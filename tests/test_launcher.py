"""Regression and contract tests for FastAPI static serving and loopback launcher (TC-006, TC-009 / NFR-002)."""

import json
import re
import socket
import subprocess
import sys
import unittest
import urllib.request
from pathlib import Path

from fastapi.testclient import TestClient

import run_simulation
from backend.app import create_app


class FastApiStaticAndLauncherTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.client = TestClient(create_app())

    def test_javascript_modules_have_js_mime_type(self):
        for asset in (
            "/studio/start.mjs",
            "/studio/routes.mjs",
            "/studio/navigation.mjs",
            "/studio/dialogs.mjs",
            "/studio/text.mjs",
            "/studio/pinyin.mjs",
            "/studio/speech.mjs",
            "/studio/hanzi_modal.mjs",
            "/studio/lesson_view.mjs",
            "/studio/grammar_builder.mjs",
            "/studio/prediction_review.mjs",
            "/app.js",
        ):
            resp = self.client.get(asset)
            content_type = resp.headers.get("content-type", "")
            self.assertEqual(resp.status_code, 200, asset)
            self.assertRegex(
                content_type,
                r"^(?:text|application)/javascript\b",
                f"{asset} served with invalid MIME type: {content_type!r}",
            )
            self.assertEqual(resp.headers.get("cache-control"), "no-store", asset)
            self.assertEqual(resp.headers.get("x-content-type-options"), "nosniff", asset)

    def test_root_index_and_stylesheets_serve_cleanly(self):
        root_resp = self.client.get("/", follow_redirects=True)
        self.assertEqual(root_resp.status_code, 200)
        self.assertRegex(root_resp.headers.get("content-type", ""), r"^text/html\b")

        index_resp = self.client.get("/index.html")
        self.assertEqual(index_resp.status_code, 200)
        self.assertRegex(index_resp.headers.get("content-type", ""), r"^text/html\b")
        self.assertEqual(index_resp.headers.get("cache-control"), "no-store")
        html = index_resp.text

        for css in ("/style.css", "/studio/studio.css"):
            resp = self.client.get(css)
            self.assertEqual(resp.status_code, 200, css)
            self.assertRegex(resp.headers.get("content-type", ""), r"^text/css\b", css)

        self.assertIn("234 Kata", html, "Novice 2 option label must match dataset count (234)")
        self.assertNotIn("*initials*", html, "Speaking rubric must not contain raw markdown")
        self.assertNotIn("*finals*", html, "Speaking rubric must not contain raw markdown")

    def test_missing_asset_returns_404(self):
        resp = self.client.get("/nonexistent-asset.js")
        self.assertEqual(resp.status_code, 404)

    def test_local_assets_have_no_external_cdn_links(self):
        web_dir = Path(run_simulation.WEB_DIRECTORY)
        external_urls = []
        for path in web_dir.rglob("*"):
            if path.suffix in {".html", ".css", ".js", ".mjs"}:
                text = path.read_text(encoding="utf-8")
                for url in re.findall(r"https?://[^\s\"'<>`)]+", text):
                    if not url.startswith("http://www.w3.org/2000/svg"):
                        external_urls.append((str(path), url))
        self.assertEqual(external_urls, [])

    def test_port_fallback_skips_occupied_loopback_port(self):
        blocker = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        try:
            if hasattr(socket, "SO_EXCLUSIVEADDRUSE"):
                blocker.setsockopt(socket.SOL_SOCKET, socket.SO_EXCLUSIVEADDRUSE, 1)
            blocker.bind((run_simulation.HOST, 0))
            blocker.listen(1)
            occupied_port = blocker.getsockname()[1]

            selected_sock = run_simulation.bind_loopback_socket(
                host=run_simulation.HOST,
                start_port=occupied_port,
                attempts=5,
            )
            try:
                selected_port = selected_sock.getsockname()[1]
                self.assertGreater(selected_port, occupied_port)
            finally:
                selected_sock.close()
        finally:
            blocker.close()

    def test_live_uvicorn_launcher_serves_health_and_mjs(self):
        proc = subprocess.Popen(
            [sys.executable, "run_simulation.py", "--no-browser"],
            cwd=str(Path(run_simulation.__file__).resolve().parent),
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            text=True,
        )
        try:
            url = None
            for _ in range(20):
                line = proc.stdout.readline()
                if not line:
                    break
                match = re.search(r"http://127\.0\.0\.1:(\d+)/index\.html", line)
                if match:
                    url = match.group(0)
                    break
            if url is None:
                proc.terminate()
                self.fail(f"Launcher did not print URL. stderr={proc.stderr.read()}")
            base = url.removesuffix("/index.html")

            with urllib.request.urlopen(base + "/api/health", timeout=5) as resp:
                self.assertEqual(resp.status, 200)
                body = json.loads(resp.read().decode("utf-8"))
                self.assertEqual(body["status"], "ok")
                self.assertEqual(body["counts"]["vocab"], 1226)

            with urllib.request.urlopen(base + "/studio/start.mjs", timeout=5) as resp:
                resp.read()
                self.assertEqual(resp.status, 200)
                self.assertRegex(resp.headers.get("Content-Type", ""), r"^text/javascript\b")
        finally:
            proc.terminate()
            try:
                proc.wait(timeout=5)
            except subprocess.TimeoutExpired:
                proc.kill()
                proc.wait(timeout=5)
            if proc.stdout:
                proc.stdout.close()
            if proc.stderr:
                proc.stderr.close()


if __name__ == "__main__":
    unittest.main()

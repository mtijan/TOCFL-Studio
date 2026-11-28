"""FastAPI application serving TOCFL Studio REST endpoints and offline web assets."""

from __future__ import annotations

import mimetypes
from pathlib import Path
from typing import Any

from fastapi import FastAPI, HTTPException, Query, Request
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

from backend import APP_VERSION
from backend.datasets import DatasetRepository

PROJECT_ROOT = Path(__file__).resolve().parent.parent
DEFAULT_WEB_DIR = PROJECT_ROOT / "web"

EXPLICIT_MIME_TYPES = {
    ".css": "text/css; charset=utf-8",
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".mjs": "text/javascript; charset=utf-8",
    ".svg": "image/svg+xml",
}

for _ext, _mime in EXPLICIT_MIME_TYPES.items():
    mimetypes.add_type(_mime.split(";")[0], _ext)


def create_app(web_dir: Path | None = None) -> FastAPI:
    """Build a configured FastAPI application bound to the given web directory."""
    resolved_web_dir = Path(web_dir or DEFAULT_WEB_DIR).resolve()
    if not (resolved_web_dir / "index.html").is_file():
        raise FileNotFoundError(f"TOCFL web application not found in {resolved_web_dir}")

    repo = DatasetRepository(resolved_web_dir / "data")

    app = FastAPI(
        title="TOCFL Studio API",
        version=APP_VERSION,
        description="Local offline FastAPI backend for TOCFL Studio Novice & Band A.",
    )
    app.state.datasets = repo
    app.state.web_dir = resolved_web_dir

    @app.middleware("http")
    async def apply_offline_headers(request: Request, call_next):
        response = await call_next(request)
        response.headers["Cache-Control"] = "no-store"
        response.headers["X-Content-Type-Options"] = "nosniff"
        if response.status_code == 200:
            suffix = Path(request.url.path).suffix.lower()
            if suffix in EXPLICIT_MIME_TYPES:
                response.headers["Content-Type"] = EXPLICIT_MIME_TYPES[suffix]
        return response

    @app.get("/api/health", tags=["system"])
    def get_health() -> dict[str, Any]:
        return {
            "status": "ok",
            "service": "tocfl-studio",
            "version": APP_VERSION,
            "counts": repo.health_counts(),
        }

    @app.get("/api/lessons", tags=["lessons"])
    def list_lessons() -> dict[str, Any]:
        items = repo.list_lessons()
        return {"total": len(items), "items": items}

    @app.get("/api/lessons/{lesson_id}", tags=["lessons"])
    def get_lesson(lesson_id: str) -> dict[str, Any]:
        lesson = repo.get_lesson(lesson_id)
        if lesson is None:
            raise HTTPException(status_code=404, detail=f"Lesson '{lesson_id}' not found.")
        return lesson

    @app.get("/api/vocab", tags=["vocabulary"])
    def search_vocab(
        q: str | None = Query(default=None, max_length=100),
        level: str | None = Query(default=None, max_length=50),
        category: str | None = Query(default=None, max_length=80),
        page: int = Query(default=1, ge=1),
        page_size: int = Query(default=25, ge=1, le=100),
    ) -> dict[str, Any]:
        return repo.query_vocab(
            q=q,
            level=level,
            category=category,
            page=page,
            page_size=page_size,
        )

    @app.get("/api/exams/mock", tags=["exams"])
    def get_mock_exam() -> dict[str, Any]:
        return repo.mock_exam

    @app.get("/api/exams/prediction", tags=["exams"])
    def get_prediction_exam() -> dict[str, Any]:
        return repo.prediction_exam

    @app.api_route("/api/{rest:path}", methods=["GET", "POST", "PUT", "PATCH", "DELETE"])
    def missing_api_route(rest: str) -> None:
        raise HTTPException(status_code=404, detail=f"API route '/api/{rest}' not found.")

    @app.get("/", include_in_schema=False)
    def serve_root() -> FileResponse:
        return FileResponse(
            resolved_web_dir / "index.html",
            media_type=EXPLICIT_MIME_TYPES[".html"],
        )

    app.mount("/", StaticFiles(directory=str(resolved_web_dir)), name="web")
    return app


app = create_app()

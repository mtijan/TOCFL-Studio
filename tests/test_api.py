"""API contract and negative boundary tests for TOCFL Studio FastAPI backend (TC-007, TC-008)."""

import unittest

from fastapi.testclient import TestClient

from backend.app import create_app


class FastApiReadEndpointsTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.client = TestClient(create_app())

    def test_health_endpoint_reports_exact_canonical_counts(self):
        resp = self.client.get("/api/health")
        self.assertEqual(resp.status_code, 200)
        self.assertEqual(resp.headers.get("cache-control"), "no-store")
        body = resp.json()
        self.assertEqual(body["status"], "ok")
        self.assertEqual(body["service"], "tocfl-studio")
        self.assertEqual(body["counts"]["lessons"], 8)
        self.assertEqual(body["counts"]["vocab"], 1226)
        self.assertEqual(
            body["counts"]["vocabByLevel"],
            {
                "Novice 1": 160,
                "Novice 2": 234,
                "Band A - Level 1": 347,
                "Band A - Level 2": 485,
            },
        )
        self.assertEqual(body["counts"]["mockListening"], 10)
        self.assertEqual(body["counts"]["mockReading"], 15)
        self.assertEqual(body["counts"]["predictionListening"], 15)
        self.assertEqual(body["counts"]["predictionReading"], 15)

    def test_lessons_list_and_detail_endpoints(self):
        resp = self.client.get("/api/lessons")
        self.assertEqual(resp.status_code, 200)
        payload = resp.json()
        self.assertEqual(payload["total"], 8)
        self.assertEqual(len(payload["items"]), 8)
        self.assertEqual([item["id"] for item in payload["items"]], [f"b1l{i}" for i in range(1, 9)])
        self.assertGreater(payload["items"][0]["vocabCount"], 0)
        self.assertGreater(payload["items"][0]["drillCount"], 0)

        detail = self.client.get("/api/lessons/b1l1")
        self.assertEqual(detail.status_code, 200)
        chapter = detail.json()
        self.assertEqual(chapter["id"], "b1l1")
        self.assertEqual(chapter["lessonNumber"], 1)
        self.assertIn("vocab", chapter)
        self.assertIn("grammar", chapter)
        self.assertIn("passage", chapter)
        self.assertIn("speakingPrompt", chapter)

    def test_vocab_search_filter_and_pagination(self):
        base = self.client.get("/api/vocab")
        self.assertEqual(base.status_code, 200)
        data = base.json()
        self.assertEqual(data["total"], 1226)
        self.assertEqual(data["page"], 1)
        self.assertEqual(data["pageSize"], 25)
        self.assertEqual(len(data["items"]), 25)
        self.assertGreater(len(data["categories"]), 0)

        # Tone-insensitive Pinyin query + Hanzi query
        by_hanzi = self.client.get("/api/vocab", params={"q": "學生"})
        self.assertEqual(by_hanzi.status_code, 200)
        self.assertTrue(any(item["word"] == "學生" for item in by_hanzi.json()["items"]))

        by_pinyin = self.client.get("/api/vocab", params={"q": "xuesheng", "level": "Novice 1"})
        self.assertEqual(by_pinyin.status_code, 200)
        self.assertTrue(any(item["word"] == "學生" for item in by_pinyin.json()["items"]))
        self.assertTrue(all(item["level"] == "Novice 1" for item in by_pinyin.json()["items"]))

        # Level filter count must match canonical Novice 2 total (234)
        n2 = self.client.get("/api/vocab", params={"level": "Novice 2", "page_size": 100})
        self.assertEqual(n2.status_code, 200)
        self.assertEqual(n2.json()["total"], 234)
        self.assertEqual(len(n2.json()["items"]), 100)

        # Unmatched query returns empty list cleanly
        empty = self.client.get("/api/vocab", params={"q": "zzznomatchterm"})
        self.assertEqual(empty.status_code, 200)
        self.assertEqual(empty.json()["total"], 0)
        self.assertEqual(empty.json()["items"], [])

    def test_exam_endpoints_return_canonical_questions(self):
        mock_resp = self.client.get("/api/exams/mock")
        self.assertEqual(mock_resp.status_code, 200)
        mock = mock_resp.json()
        self.assertEqual(len(mock["listeningQuestions"]), 10)
        self.assertEqual(len(mock["readingQuestions"]), 15)

        pred_resp = self.client.get("/api/exams/prediction")
        self.assertEqual(pred_resp.status_code, 200)
        pred = pred_resp.json()
        self.assertEqual(len(pred["listeningQuestions"]), 15)
        self.assertEqual(len(pred["readingQuestions"]), 15)
        self.assertEqual(len(pred["metadata"]["lessonsMeta"]), 8)

    def test_negative_and_boundary_validation(self):
        # Unknown lesson IDs and path-like probes must return 404
        for bad_id in ("b1l9", "b1l0", "unknown", "..%2Fapp.py"):
            resp = self.client.get(f"/api/lessons/{bad_id}")
            self.assertEqual(resp.status_code, 404, bad_id)

        # Pagination boundaries and max query length must return 422
        for params in (
            {"page": 0},
            {"page": -1},
            {"page_size": 0},
            {"page_size": 101},
            {"q": "a" * 101},
        ):
            resp = self.client.get("/api/vocab", params=params)
            self.assertEqual(resp.status_code, 422, params)

        # Unknown /api/* route returns 404 JSON rather than index.html
        missing_api = self.client.get("/api/does-not-exist")
        self.assertEqual(missing_api.status_code, 404)


if __name__ == "__main__":
    unittest.main()

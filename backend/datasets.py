"""Read-only dataset repository parsing canonical web/data/*.js files."""

from __future__ import annotations

import json
import math
import re
import unicodedata
from pathlib import Path
from typing import Any

_JS_ASSIGNMENT_RE = re.compile(r"window\.[A-Z0-9_]+\s*=\s*")


def normalize_pinyin(text: str) -> str:
    """Normalize tone-marked Pinyin into lowercase ASCII for tone-insensitive search."""
    decomposed = unicodedata.normalize("NFD", str(text or ""))
    without_marks = "".join(ch for ch in decomposed if unicodedata.category(ch) != "Mn")
    return without_marks.replace("ü", "u").replace("Ü", "u").lower()


def load_js_dataset(file_path: Path) -> Any:
    """Parse a canonical `window.<SYMBOL> = <JSON>;` dataset file."""
    if not file_path.is_file():
        raise FileNotFoundError(f"Canonical dataset not found: {file_path}")
    raw = file_path.read_text(encoding="utf-8")
    match = _JS_ASSIGNMENT_RE.search(raw)
    if not match:
        raise ValueError(f"Unexpected dataset format (missing window assignment): {file_path}")
    payload = raw[match.end() :].strip()
    if payload.endswith(";"):
        payload = payload[:-1].strip()
    return json.loads(payload)


class DatasetRepository:
    """In-memory read model backed directly by canonical web/data/*.js files."""

    def __init__(self, data_dir: Path) -> None:
        self.data_dir = Path(data_dir)
        self._lessons: list[dict[str, Any]] = load_js_dataset(self.data_dir / "lessons_b1l1_l8.js")
        self._lessons_by_id: dict[str, dict[str, Any]] = {
            lesson["id"]: lesson for lesson in self._lessons
        }
        self._vocab: list[dict[str, Any]] = load_js_dataset(self.data_dir / "tocfl_vocab_band_a.js")
        self._mock_exam: dict[str, Any] = load_js_dataset(self.data_dir / "official_mock_data.js")
        self._prediction_exam: dict[str, Any] = load_js_dataset(
            self.data_dir / "prediction_exam_b1l1_l8.js"
        )

        self._vocab_index: list[tuple[dict[str, Any], str, str, str, str]] = [
            (
                item,
                str(item.get("word") or "").lower(),
                str(item.get("pinyin") or "").lower(),
                normalize_pinyin(item.get("pinyin") or ""),
                str(item.get("meaning") or "").lower(),
            )
            for item in self._vocab
        ]
        self._categories: list[str] = sorted(
            {str(item["category"]) for item in self._vocab if item.get("category")}
        )
        self._vocab_by_level: dict[str, int] = {}
        for item in self._vocab:
            level = str(item.get("level") or "Unknown")
            self._vocab_by_level[level] = self._vocab_by_level.get(level, 0) + 1

    @property
    def mock_exam(self) -> dict[str, Any]:
        return self._mock_exam

    @property
    def prediction_exam(self) -> dict[str, Any]:
        return self._prediction_exam

    def health_counts(self) -> dict[str, Any]:
        return {
            "lessons": len(self._lessons),
            "vocab": len(self._vocab),
            "vocabByLevel": dict(self._vocab_by_level),
            "mockListening": len(self._mock_exam.get("listeningQuestions", [])),
            "mockReading": len(self._mock_exam.get("readingQuestions", [])),
            "predictionListening": len(self._prediction_exam.get("listeningQuestions", [])),
            "predictionReading": len(self._prediction_exam.get("readingQuestions", [])),
        }

    def list_lessons(self) -> list[dict[str, Any]]:
        summaries = []
        for lesson in self._lessons:
            grammar = lesson.get("grammar") or []
            drill_count = sum(len(point.get("drills") or []) for point in grammar)
            summaries.append(
                {
                    "id": lesson["id"],
                    "lessonNumber": lesson["lessonNumber"],
                    "title": lesson["title"],
                    "pinyin": lesson.get("pinyin", ""),
                    "meaning": lesson.get("meaning", ""),
                    "summary": lesson.get("summary", ""),
                    "vocabCount": len(lesson.get("vocab") or []),
                    "grammarCount": len(grammar),
                    "drillCount": drill_count,
                }
            )
        return summaries

    def get_lesson(self, lesson_id: str) -> dict[str, Any] | None:
        return self._lessons_by_id.get(lesson_id)

    def query_vocab(
        self,
        *,
        q: str | None = None,
        level: str | None = None,
        category: str | None = None,
        page: int = 1,
        page_size: int = 25,
    ) -> dict[str, Any]:
        raw_query = (q or "").strip().lower()
        norm_query = normalize_pinyin(raw_query) if raw_query else ""
        level_filter = (level or "").strip()
        category_filter = (category or "").strip()

        matched: list[dict[str, Any]] = []
        for item, word_l, pinyin_l, norm_py, meaning_l in self._vocab_index:
            if level_filter and level_filter != "ALL" and item.get("level") != level_filter:
                continue
            if (
                category_filter
                and category_filter != "ALL"
                and item.get("category") != category_filter
            ):
                continue
            if raw_query and not (
                raw_query in word_l
                or raw_query in pinyin_l
                or norm_query in norm_py
                or raw_query in meaning_l
            ):
                continue
            matched.append(item)

        total = len(matched)
        total_pages = max(1, math.ceil(total / page_size)) if total > 0 else 0
        start = (page - 1) * page_size
        items = matched[start : start + page_size]

        return {
            "total": total,
            "page": page,
            "pageSize": page_size,
            "totalPages": total_pages,
            "categories": list(self._categories),
            "items": items,
        }

# TOCFL Studio — Project State & Agent Handoff Brief

- **Workspace / Project:** `TOCFL Studio` (`d:\Self Project\TOCFL`)
- **Git Branch & Commit:** `main`, pushed to `https://github.com/mtijan/TOCFL-Studio` (public; see `git log` for the current commit). `git init` and the push were authorized by the user on 2026-11-28. `materials/`, `docs/`, and three copyrighted datasets (`web/data/official_mock_data.js`, `web/data/lessons_b1l1_l8.js`, `web/data/tocfl_vocab_band_a.js`) are excluded via `.gitignore` and exist only in the local workspace. The `docs/` links below work only there, and a fresh clone cannot start the backend or pass the Python tests (`tests/test_api.py`, `tests/test_launcher.py`) without those datasets; the Node tests still pass.
- **Authorized Scope:** Baseline audit & bug fixes (`softwareskill-09`/`08`/`07`), full SoftwareSkill documentation suite + offline HTML/SVG portal (`softwareskill-02`/`03`/`05`/`14`), FastAPI read-only backend & loopback launcher migration (`SLICE-05`–`SLICE-06`), Frontend ES Module decomposition (`SLICE-07` / `ADR-003`), compound learnings (`softwareskill-12`), and handoff brief (`softwareskill-15`). Explicitly excluded: DB/auth writes, frontend framework rewrite, asset deletion in `materials/` or `design/runtime/`, and Git operations.
- **Impacted Contract IDs:** `FR-001`, `FR-002`, `FR-003`, `FR-004`, `FR-005`, `NFR-001`, `NFR-002`, `ADR-001`, `ADR-002`, `ADR-003`, `API-001`–`API-006`, `TC-001`–`TC-009`

## Active Contracts & Decision Changes
- **Active baseline:** [docs/00_README.md](docs/00_README.md), [docs/GLOSSARY.md](docs/GLOSSARY.md), [docs/03_SRS.md](docs/03_SRS.md), [docs/06_Architecture.md](docs/06_Architecture.md), [docs/08_API_Integration.md](docs/08_API_Integration.md), [docs/11_Traceability.md](docs/11_Traceability.md), [docs/catalogs/](docs/catalogs/document-order.json)
- **Decisions in force:**
  - `ADR-001` (Reaffirmed): Stay on zero-build Vanilla HTML/CSS + ES Modules; no SPA framework migration.
  - `ADR-002`: FastAPI + Uvicorn loopback runtime (`backend/app.py`, `backend/datasets.py`, `run_simulation.py`) parsing canonical `web/data/*.js` once at startup as single source of truth.
  - `ADR-003`: Extracted 7 cohesive ES Modules under `web/studio/` (`text.mjs`, `pinyin.mjs`, `speech.mjs`, `hanzi_modal.mjs`, `lesson_view.mjs`, `grammar_builder.mjs`, `prediction_review.mjs`) wired via `web/studio/start.mjs`, reducing `web/app.js` (`732 -> 102` lines), `flashcard_module.js` (`1,296 -> 784` lines), and `prediction_exam_module.js` (`1,003 -> 680` lines) while removing duplicate escaping/Pinyin helpers.

## File Changes
- **Created in this session:**
  - Backend & packaging: `pyproject.toml`, `backend/__init__.py`, `backend/datasets.py`, `backend/app.py`
  - Extracted frontend ES Modules: `web/studio/text.mjs`, `web/studio/pinyin.mjs`, `web/studio/speech.mjs`, `web/studio/hanzi_modal.mjs`, `web/studio/lesson_view.mjs`, `web/studio/grammar_builder.mjs`, `web/studio/prediction_review.mjs`
  - Tests: `tests/test_api.py`, `tests/test_launcher.py`, `tests/frontend-modules.test.mjs`
  - Full docs, diagrams, catalogs, learnings, evidence, portal: `docs/00_README.md`–`docs/14_Verification.md`, `docs/A1_Standards.md`–`docs/A3_Diagram_Catalogue.md`, `docs/GLOSSARY.md`, `docs/catalogs/*.json`, `docs/diagrams/*`, `docs/evidence/*`, `docs/learnings/LEARNING-001.md`, `docs/portal/*`, `STATE.md`
- **Modified in this session:**
  - `run_simulation.py`, `web/index.html`, `web/studio/studio.css`, `web/studio/start.mjs`, `web/app.js`, `web/modules/flashcard_module.js`, `web/modules/prediction_exam_module.js`, `web/modules/mock_exam_module.js`, `web/modules/vocab_dictionary.js`, `tests/browser-smoke.mjs`, `README.md`, `docs/PANDUAN_PLATFORM_TOCFL.md`
- **Pre-existing files preserved untouched:** `web/data/*.js`, `web/style.css`, `run_simulation.bat`, `.gitignore`, `design/*`, `materials/*`, `docs/PROTOTIPE_TOCFL.md`, `docs/REBUILD_TOCFL.md`

## Executed Verification Evidence
- **Primary evidence log:** [docs/evidence/2026-11-28-local-verification.md](docs/evidence/2026-11-28-local-verification.md)
- **Stage Status:**
  - **Design baseline:** `Approved`
  - **Local verified:** `Yes` (`FR-001`–`FR-005`, `NFR-001`–`NFR-002`, `TC-001`–`TC-009`: Node unit `7/7`, Python API/launcher `11/11`, live Chrome E2E `9/9`)
  - **Integration verified:** `N/A`
  - **Production technical verified:** `N/A`
  - **UAT accepted:** `No` (awaiting user review)

## Remaining Optional Decisions (Approval Required)
1. **Initialize Git (`git init`)** for version history and `/softwareskill-06` worktree support.
2. **Asset hygiene:** Clean up mojibake extraction folder `materials/TOCFL_Official_Mock_Tests/TOCFL_Kosa_Kata_8000_Extracted/` (duplicates `TOCFL_Kosa_Kata_8000.zip`) and decide tracking policy for `design/runtime/*.png`.
3. **Optional future slice:** Add SQLite persistence via FastAPI for cross-port/cross-browser flashcard mastery & exam score history, or split remaining `web/style.css` (`3,890` lines) into per-feature stylesheets.

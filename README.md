# TOCFL Studio

Aplikasi latihan Mandarin Taiwan untuk TOCFL Novice dan Band A dengan backend lokal **FastAPI**. Materi mencakup delapan bab 時代華語, flashcard dan susun kata, empat keterampilan, bank kosakata 1.226 kata, simulasi Band A, serta ujian prediksi Bab 1–8.

## Cara menjalankan

Gunakan Python 3.10 atau lebih baru dengan dependensi pada [pyproject.toml](pyproject.toml) (`fastapi`, `uvicorn`). Klik dua kali `run_simulation.bat` di Windows atau jalankan dari folder proyek:

```powershell
python run_simulation.py
```

Jika menyiapkan environment baru dengan `uv` atau `venv`:

```powershell
uv sync
# atau
python -m venv .venv
.venv\Scripts\pip install -e ".[dev]"
```

Buka alamat yang dicetak terminal. Server FastAPI/Uvicorn mencoba `127.0.0.1:8088` terlebih dahulu dan memilih port berikutnya bila port tersebut sedang dipakai (hingga 15 percobaan). Tekan Ctrl+C untuk menghentikan server. Tambahkan `--no-browser` untuk menjalankan server tanpa membuka browser otomatis.

Aplikasi memakai HTML, CSS, dan JavaScript lokal tanpa CDN eksternal. Endpoint REST baca dataset tersedia di `/api/health`, `/api/lessons`, `/api/lessons/{lesson_id}`, `/api/vocab`, `/api/exams/mock`, `/api/exams/prediction` (serta dokumentasi interaktif OpenAPI lokal di `/docs`). Pelafalan menggunakan suara Mandarin yang tersedia di browser atau sistem operasi. Progres flashcard (`tocfl_mastered_cards_v1`) disimpan oleh browser berdasarkan alamat dan port aplikasi.

## Struktur proyek

| Lokasi | Isi |
| --- | --- |
| [backend/](backend/) | Aplikasi FastAPI (`app.py`) dan loader dataset kanonik (`datasets.py`) |
| [web/](web/) | Halaman, stylesheet, pengendali, modul latihan, dan dataset kanonik (`web/data/*.js`) |
| `materials/slides/` | Presentasi bahan belajar (hanya lokal, lihat catatan di bawah) |
| `materials/TOCFL_Official_Mock_Tests/` | PDF, arsip kosakata, dan materi referensi (hanya lokal) |
| `docs/` | (Hanya lokal) Dokumentasi rekayasa penuh (`00_README`–`14_Verification`, `A1`–`A3`, `GLOSSARY`, katalog JSON, diagram, portal HTML luring) dan panduan pengguna |
| [design/](design/) | Dokumen FigCraft yang bisa diedit dan pratinjau tampilan |
| [tests/](tests/) | Uji unit rute, uji kontrak API FastAPI, uji launcher HTTP, dan smoke test browser |

Server lokal FastAPI menyajikan aset dari `web/` dan REST API di `/api/*`. Materi referensi dapat dibuka langsung dari folder `materials/`.

> **Catatan repositori:** beberapa berkas hanya disimpan di komputer lokal dan tidak disertakan di repositori ini karena berisi materi berhak cipta milik pihak lain atau dokumentasi internal:
>
> - `materials/`: slide buku teks, PDF resmi TOCFL, arsip kosakata, dan font.
> - `docs/`: dokumentasi rekayasa dan portal luring.
> - `web/data/official_mock_data.js` (soal simulasi resmi SC-TOP), `web/data/lessons_b1l1_l8.js` (isi pelajaran 時代華語 Bab 1–8), dan `web/data/tocfl_vocab_band_a.js` (daftar kosakata SC-TOP).
>
> Backend memuat keempat dataset di `web/data/` saat mulai. Tanpa ketiga dataset di atas, aplikasi dan uji Python (`tests/test_api.py`, `tests/test_launcher.py`) tidak dapat dijalankan dari salinan repositori ini (uji Node tetap berjalan); letakkan berkas dataset Anda sendiri dengan nama yang sama di `web/data/` terlebih dahulu.

## Verifikasi lokal

```powershell
node --test tests/routes.test.mjs tests/frontend-modules.test.mjs
python -m unittest discover -s tests -p "test_*.py" -v
```

Untuk smoke test browser end-to-end (`tests/browser-smoke.mjs`), jalankan server lokal (`python run_simulation.py --no-browser`) lalu jalankan `node --test tests/browser-smoke.mjs` dengan `TOCFL_CHROME_EXE` dan `TOCFL_PUPPETEER_PATH` mengarah ke Chrome dan `puppeteer-core` lokal.

## Dokumentasi & Panduan

- [Status & handoff proyek](STATE.md)

Dokumen berikut hanya tersedia di salinan lokal (`docs/` tidak disertakan di repositori):

- Indeks dokumentasi rekayasa (BRD, PRD, SRS, Arsitektur, API, RTM, Verifikasi): `docs/00_README.md`
- Portal dokumentasi HTML luring: `docs/portal/index.html`
- Panduan belajar dan simulasi (Pengguna): `docs/PANDUAN_PLATFORM_TOCFL.md`
- Panduan prototipe UI/UX: `docs/PROTOTIPE_TOCFL.md`
- Kontrak pembangunan ulang awal: `docs/REBUILD_TOCFL.md`

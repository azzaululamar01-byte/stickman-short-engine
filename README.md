# Stickman Shorts Engine (Remotion + GitHub Actions + Colab + ElevenLabs)

Template **full kode vektor 2D** untuk produksi **YouTube Shorts & FB Reels (<=60 detik, 1080x1920, 30fps)** tanpa edit manual di CapCut dan tanpa generate gambar AI satu-satu.

## Isi Repo
- `src/` — Engine stickman SVG modular (10 ekspresi, 11 pose, napas + kedip mata + lip-sync bicara, kamera Ken Burns/shake, 16 prop vektor, subtitle dinamis per kata, SFX bawaan).
- `episodes/ep01_contoh.json` — Contoh episode siap tes render (±48 detik, 11 adegan).
- `public/sfx/` — 4 efek suara sintetis bebas royalti (`pop`, `whoosh`, `boom`, `ding`).
- `public/audio/` — Tempat upload MP3 dari ElevenLabs.
- `colab/whisper_align_colab.ipynb` — Auto-trim hening + timestamp per kata (Whisper) + sinkronisasi otomatis tiap adegan.
- `claude-skill/SKILL.md` — Prompt/skill Claude agar langsung keluar naskah ElevenLabs + JSON valid.
- `.github/workflows/render.yml` — Workflow GitHub Actions render otomatis MP4 + Contact Sheet 4 frame.

## Alur Kerja Harian (±10–15 Menit / Video)
1. **Setup Repo Sekali Saja:** Buat repository GitHub baru lalu upload semua isi folder ini (pastikan folder `.github/workflows/` ikut ter-upload). Tes klik tab **Actions** → **Render Stickman Short (Remotion)** → **Run workflow** (default `episodes/ep01_contoh.json`).
2. **Naskah + JSON di Claude:** Paste isi `claude-skill/SKILL.md` ke Claude + isi 1 ide episode. Simpan JSON-nya sebagai `episodes/ep02.json`. Audit cepat hook & ejaan (`hape`, `wai-fai`, `pir`).
3. **Suara di ElevenLabs (Web UI Gratis):** Paste Blok 1. Pakai model **Eleven Multilingual v2**, speed `1.0`, stability `50`, similarity `75`. Download MP3 & dengarkan sekali sebelum lanjut.
4. **Auto-Timestamp di Google Colab:** Upload `colab/whisper_align_colab.ipynb` ke Colab → upload MP3 ElevenLabs + `ep02.json` → jalankan semua sel → dapat `ep02_clean.mp3` & `ep02_ready.json`.
5. **Render Otomatis di GitHub Actions:** Upload `ep02_clean.mp3` ke `public/audio/` dan `ep02_ready.json` ke `episodes/`. GitHub Actions langsung merender Contact Sheet 4 frame + MP4 `1080x1920` 30fps siap download & upload ke YT Shorts + FB Reels!

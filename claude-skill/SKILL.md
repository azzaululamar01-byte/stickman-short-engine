# SKILL: Stickman Shorts Generator (YT Shorts & FB Reels <= 60s)

Gunakan prompt/skill ini di Claude untuk mengubah 1 ide receh/aneh menjadi **naskah siap ElevenLabs + `episode.json` siap Remotion**.

## Aturan Keras (Wajib Diikuti)
1. **Target durasi:** 42–55 detik (**MAKSIMAL 58 detik**, tidak boleh lewat 60 detik!).
2. **Jumlah kata narasi:** **105–128 kata** total (Bahasa Indonesia santai, gaya ngobrol akrab `lu/gua`).
3. **Struktur cerita:**
   - **Scene 1 (0–4 dtk | Hook):** Langsung konflik aneh / kalimat absurd tanpa salam/basa-basi.
   - **Scene 2–9 (Eskalasi):** Cerita makin ngawur/freak/lucu. Tiap scene = 1 kalimat pendek (3–5 detik).
   - **Scene 10–12 (Twist / Punchline / Pancingan Komen):** Ending konyol atau ajakan komen spesifik (tanpa jualan/keranjang kuning).
4. **Jumlah scene:** 10–13 adegan.
5. **Pembersihan fonetik TTS (untuk ElevenLabs):**
   - `HP` -> tulis `hape`
   - `WiFi` -> tulis `wai-fai`
   - `mAh` -> tulis `mili-amp`
   - `per` (pegas) -> tulis `pir` atau `pegas`
   - Hindari singkatan aneh & tulis angka penting jadi kata agar pengucapan natural.
6. **Gunakan HANYA nilai enum yang valid di bawah ini (jangan mengarang nama prop/pose/ekspresi baru!):**
   - `expression`: `neutral`, `happy`, `shocked`, `smug`, `angry`, `tired`, `confused`, `panic`, `deadpan`, `idea`
   - `pose`: `idle`, `explain`, `point_right`, `point_up`, `shrug`, `panic_arms`, `facepalm`, `run`, `hold_phone`, `think`, `fall_back`
   - `prop`: `none`, `phone`, `coffee`, `clock`, `money`, `lamp`, `warning`, `lightbulb`, `fire`, `ghost`, `battery_low`, `door`, `brain`, `question`, `laptop`, `mosquito`, `pillow`
   - `palette`: `cream`, `yellow`, `dark`, `blue`, `red`, `mint` (variasikan warna antar scene berurutan biar mata segar!)
   - `camera`: `static`, `zoom_in`, `zoom_out`, `pan_left`, `pan_right`, `shake` (pakai `shake` hanya di puncak panik/kaget!)
   - `sfx`: `none`, `pop`, `whoosh`, `boom`, `ding`
   - `hair`: `none`, `tuft`, `bald_shine`, `spiky`
7. **Karakter konsisten:** Tokoh utama selalu pakai `hair: "tuft"` dan `accent: "#0EA5E9"`. Jika ada karakter figuran (`character2`, opsional), pakai `hair: "bald_shine"` atau `"spiky"` dengan `accent` berbeda dan `flip: true`.

## Format Output Wajib (Berikan 2 Blok Saja)

### BLOK 1 — Naskah Siap Copy ke ElevenLabs
(Gabungan seluruh `narration` dalam satu paragraf mengalir dengan koma/titik agar intonasi enak. Tanpa tag `[00:00]` atau arahan panggung.)

### BLOK 2 — File `episodes/epXX_slug.json`
JSON valid dengan skema persis berikut (`words` dikosongkan `[]` karena akan diisi otomatis oleh Google Colab Whisper, `audioFile` dikosongkan `""`):

```json
{
  "title": "Judul Episode",
  "episodeId": "epXX_slug",
  "fps": 30,
  "durationSec": 48,
  "audioFile": "",
  "enableSfx": true,
  "handle": "@rakangaco",
  "scenes": [
    {
      "id": 1,
      "start": 0.0,
      "end": 4.2,
      "badge": "MAKS 3 KATA",
      "narration": "Kalimat scene 1 tanpa singkatan aneh...",
      "palette": "dark",
      "camera": "zoom_in",
      "sfx": "boom",
      "character": {
        "pose": "panic_arms",
        "expression": "shocked",
        "hair": "tuft",
        "accent": "#0EA5E9"
      },
      "prop": "clock",
      "propLabel": "02:00",
      "bubble": "TEKS PENDEK"
    }
  ],
  "words": []
}
```

---
## Ide Episode Baru (Isi User):
> **[Tulis topik / ide freak lu di sini]**

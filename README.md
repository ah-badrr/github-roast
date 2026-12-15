# RoastMyStack

Aplikasi web lokal untuk me-roast profil GitHub publik atau teks/PDF CV dengan Gemini `gemini-3.5-flash-lite`. Hasilnya berbahasa Indonesia, bisa diatur personanya dan level pedasnya, serta disertai saran perbaikan.

## Persyaratan

- Python 3.10+
- API key Google Gemini

## Menjalankan lokal

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
```

Isi `GEMINI_API_KEY` di `.env`, lalu jalankan dari root proyek:

```powershell
uvicorn backend.app:app --reload
```

Buka <http://127.0.0.1:8000>. Tailwind CSS dan font dimuat dari CDN, sehingga tampilan tersebut memerlukan koneksi internet.

## API

`POST /api/roast` menerima JSON:

```json
{
  "mode": "github",
  "input_data": "octocat",
  "persona": "Senior Dev Kurang Tidur",
  "spice_level": 2
}
```

`mode` adalah `github` atau `cv`; `persona` adalah `HRD Startup Capek`, `Senior Dev Kurang Tidur`, atau `Dosen Pembimbing Killer`; `spice_level` adalah integer 1-3. Mode CV juga menerima teks melalui `input_data`.

Untuk CV PDF, kirim `multipart/form-data` dengan field `mode=cv`, `input_data` (opsional), `persona`, `spice_level`, dan `file` (PDF maksimal 8 MB). Teks CV dinormalisasi dan dipotong menjadi maksimal 4000 karakter sebelum dikirim ke Gemini.

Respons sukses berisi `skor_kelayakan`, `julukan`, `roasting_utama`, `poin_dosa`, `saran_tobat`, dan `fake_rejection`. Kesalahan input menggunakan status 4xx; kegagalan GitHub/Gemini dikembalikan sebagai error 4xx/5xx dengan pesan yang dapat dibaca.

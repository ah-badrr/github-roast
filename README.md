<div align="center">

# RoastMyStack 🔥

### Career review, extra sambal.

Tempel CV atau username GitHub-mu. Dapatkan review karier IT yang spesifik, jujur, dan pedasnya bisa diatur—tanpa membakar server production.

[Mulai cepat](#-mulai-cepat) · [Fitur](#-fitur) · [API](#-api) · [Struktur proyek](#-struktur-proyek)

![Python](https://img.shields.io/badge/Python-3.10%2B-3776AB?logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/API-FastAPI-009688?logo=fastapi&logoColor=white)
![Gemini](https://img.shields.io/badge/AI-Gemini%203.5%20Flash--Lite-8E75B2)

</div>

---

## ✨ Fitur

| Sumber roast | Yang diperiksa |
| --- | --- |
| **GitHub** | Bio profil, jumlah repo, bahasa dominan, serta deskripsi dan star hingga 15 repo terbaru. |
| **CV / Bio** | Tempel teks atau unggah PDF hingga 8 MB; teks dinormalisasi dan dibatasi 4.000 karakter. |

Pilih salah satu dari tiga persona—**HRD Startup Capek**, **Senior Dev Kurang Tidur**, atau **Dosen Pembimbing Killer**—lalu atur spice meter dari sindiran halus sampai nuclear.

Hasilnya mencakup skor kelayakan, julukan, roast utama, poin dosa, saran tobat, dan email penolakan fiktif. Gunakan hasil AI sebagai bahan evaluasi, bukan keputusan hiring.

## 🚀 Mulai cepat

**Butuh:** Python 3.10+ dan API key Google Gemini. Ambil key di [Google AI Studio](https://aistudio.google.com/app/apikey).

<details open>
<summary><strong>Setup di Windows / PowerShell</strong></summary>

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
```

Isi `GEMINI_API_KEY` di `.env`, lalu jalankan:

```powershell
uvicorn backend.app:app --reload
```

Buka **[http://127.0.0.1:8000](http://127.0.0.1:8000)** dan mulai review.

</details>

> **Jaga API key-mu:** simpan hanya di `.env`. Jangan masukkan key ke README, `.env.example`, screenshot, atau commit Git. Aplikasi memakai model `gemini-3.5-flash-lite`.

## 🧭 Cara pakai

1. Pilih tab **GitHub** atau **CV / Bio**.
2. Masukkan username, tempel teks CV, atau unggah PDF.
3. Pilih persona reviewer dan level pedasnya.
4. Tekan **Mulai roast**, lalu salin hasil jika ingin menyimpannya.

<details>
<summary><strong>Privasi dan pemrosesan data</strong></summary>

- Mode GitHub membaca profil dan repositori publik melalui GitHub REST API.
- Teks CV dikirim ke Google Gemini untuk menghasilkan analisis; aplikasi ini tidak menyimpan file atau hasil roast.
- PDF diproses di backend untuk mengekstrak teks. Maksimal 4.000 karakter CV yang diteruskan ke Gemini.
- Tampilan memuat Tailwind CSS dan font dari CDN, jadi perlu koneksi internet.

</details>

## 🔌 API

### `POST /api/roast`

Untuk JSON, kirim `mode`, `input_data`, `persona`, dan `spice_level`:

```json
{
  "mode": "github",
  "input_data": "octocat",
  "persona": "Senior Dev Kurang Tidur",
  "spice_level": 2
}
```

| Field | Nilai |
| --- | --- |
| `mode` | `github` atau `cv` |
| `input_data` | Username GitHub atau teks CV/Bio |
| `persona` | `HRD Startup Capek`, `Senior Dev Kurang Tidur`, atau `Dosen Pembimbing Killer` |
| `spice_level` | Integer `1` (halus), `2` (pedas), atau `3` (nuclear) |

Untuk PDF, kirim `multipart/form-data` dengan `mode=cv`, `persona`, `spice_level`, opsional `input_data`, dan file PDF pada field `file`:

```powershell
curl.exe -X POST http://127.0.0.1:8000/api/roast `
  -F "mode=cv" `
  -F "persona=HRD Startup Capek" `
  -F "spice_level=2" `
  -F "file=@resume.pdf;type=application/pdf"
```

<details>
<summary><strong>Bentuk respons</strong></summary>

```json
{
  "skor_kelayakan": 72,
  "julukan": "Kolektor Repo Fork",
  "roasting_utama": "Roast spesifik dalam 2–3 kalimat.",
  "poin_dosa": ["Poin 1", "Poin 2", "Poin 3"],
  "saran_tobat": ["Saran 1", "Saran 2"],
  "fake_rejection": "Paragraf simulasi email penolakan yang kocak."
}
```

</details>

<details>
<summary><strong>Status error yang umum</strong></summary>

| HTTP | Arti |
| --- | --- |
| `404` | Username GitHub tidak ditemukan. |
| `422` | Input, persona, atau file tidak valid. |
| `429` | Kuota/rate limit layanan eksternal tercapai. |
| `502` / `503` | Layanan eksternal sedang bermasalah; Gemini dicoba ulang untuk gangguan sementara. |

</details>

## 🗂️ Struktur proyek

```text
backend/
  app.py          # FastAPI, integrasi GitHub/Gemini, ekstraksi PDF
frontend/
  index.html      # UI dark mode
  app.js          # Interaksi browser dan rendering hasil
.env.example      # Template konfigurasi API key
requirements.txt
```

---

<div align="center">

Dibuat untuk developer yang ingin feedback jujur—dan masih punya mental untuk membacanya.<br />
**Roast yang bagus bikin ketawa dulu, lalu buka README dan mulai memperbaiki.**

</div>

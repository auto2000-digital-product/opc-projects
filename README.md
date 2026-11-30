# Auto2000

Landing page satu halaman untuk dealer Auto2000 yang ditujukan ke publik umum, dengan tujuan utama calon pembeli memesan test drive lewat form booking. Halaman memuat hero, profil singkat, daftar mobil, testimoni, form booking test drive, dan kontak, dengan desain orisinal bergaya otomotif modern yang responsif di HP.

Status: **Rilis (UAT disetujui klien)** · Uji terakhir: **25/25 lulus** (putaran 2)

Repo ini ditulis langsung oleh tim di artifact OPC. Setiap role melakukan commit sendiri:

| Folder | Isi | Ditulis oleh |
|---|---|---|
| `spec/` | Discovery, PRD, roadmap, BRD, user story, desain, API-Spec | PM, BPA, Designer, Backend |
| `frontend/` | Website (HTML, CSS, JS) | Frontend |
| `backend/` | API Node.js + Express + PostgreSQL | Backend |
| `qa/` | Test case, test Playwright, bug log, laporan uji | QA |

## Menjalankan secara manual

Butuh Node.js 18+ dan PostgreSQL.

```bash
# 1. Backend (juga menyajikan frontend di http://localhost:3000)
cd backend
npm install
cp .env.example .env        # isi DATABASE_URL dan ADMIN_TOKEN
npm run db:init             # membuat tabel dari db/schema.sql
npm start

# 2. QA (terminal lain)
cd qa
npm install
npx playwright install chromium
BASE_URL=http://localhost:3000 npx playwright test
```

## Definition of Done

1. Form booking test drive tervalidasi (nama, nomor HP, tanggal, model mobil) dan data terkirim
2. Tampil baik di layar HP 375px tanpa geser ke samping
3. Bagian hero, tentang, daftar mobil, testimoni, dan kontak tampil lengkap
4. Tombol WhatsApp dan telepon berfungsi
5. Halaman terbuka dalam waktu kurang dari 3 detik
6. Lulus semua test QA

# Leonard Coffee Shop

Landing page satu halaman untuk Leonard Coffee Shop di Jakarta Utara, ditujukan untuk mahasiswa dan pegawai muda. Halaman menampilkan hero, menu kopi (espresso, latte, americano, aren latte) dengan harga dan deskripsi singkat, serta lokasi dan kontak. Gaya visual memakai warna hitam, hijau army, dan putih.

Status: **Rilis (UAT disetujui klien)** · Uji terakhir: **24/24 lulus** (putaran 1)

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

1. Halaman menampilkan hero, menu 4 kopi (espresso, latte, americano, aren latte) dengan harga dan deskripsi singkat, lokasi, dan kontak
2. Tampilan rapi di HP 375px dan desktop 1280px tanpa elemen terpotong
3. Warna hitam, hijau army, dan putih konsisten di seluruh halaman
4. Tombol WhatsApp berfungsi dan membuka chat dengan nomor yang benar
5. Seluruh teks berbahasa Indonesia dan bebas typo
6. Lulus semua test QA frontend tanpa error kritis

# Auto2000 API

Node.js + Express + PostgreSQL.

```bash
npm install
cp .env.example .env
npm run db:init
npm start
```

| Method | Path | Auth | Keterangan |
|---|---|---|---|
| POST | /api/contact-messages | none | Menyimpan pesan dari form kontak |
| POST | /api/test-drive-bookings | none | Menyimpan booking test drive dari form booking |
| GET | /api/cars | none | Daftar model mobil yang aktif untuk ditampilkan di landing page |
| GET | /api/testimonials | none | Daftar testimoni pelanggan yang sudah dipublikasikan (maksimal 3) |
| GET | /api/admin/test-drive-bookings | admin | Admin melihat daftar booking test drive terbaru untuk ditindaklanjuti dalam 1 hari kerja |

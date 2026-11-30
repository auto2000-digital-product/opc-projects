# Leonard Coffee Shop API

Node.js + Express + PostgreSQL.

```bash
npm install
cp .env.example .env
npm run db:init
npm start
```

| Method | Path | Auth | Keterangan |
|---|---|---|---|
| POST | /api/contact-messages | none | Menyimpan pesan dari form kontak. Validasi: name wajib (2-100 karakter), email wajib dan format valid, phone opsional (hanya angka, spasi, +, -, maks 20 karakter), message wajib (10-1000 karakter). |
| GET | /api/menu-items | none | Mengambil daftar menu kopi aktif beserta harga dan deskripsi, diurutkan berdasarkan sort_order. |
| POST | /api/newsletter-subscriptions | none | Mendaftarkan email untuk menerima kabar terbaru dari Leonard Coffee Shop. Email yang sudah terdaftar tidak dibuat ulang. |
| GET | /api/admin/contact-messages | admin | Admin melihat daftar pesan kontak dengan paginasi dan filter status. |
| PATCH | /api/admin/contact-messages/:id | admin | Admin mengubah status pesan kontak (baru, dibaca, dibalas). |

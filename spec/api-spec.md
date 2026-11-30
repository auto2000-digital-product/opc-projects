<!-- API-Spec v1 · ditulis oleh tim OPC -->
# API Spec v1

Status: **Draft** · Penulis: Arif (Backend)

## API Spec

Keputusan desain: (1) BRD menyatakan halaman tidak punya form, sedangkan arahan senior mewajibkan POST /api/contact-messages. Endpoint ini tetap dibuat sebagai API, dan frontend belum wajib memanggilnya sampai ada keputusan klien. (2) Harga menu mengikuti US-02 (18.000, 20.000, 25.000, 28.000). Data menu disimpan di database supaya harga bisa diubah tanpa deploy ulang. (3) Booking/reservasi tidak dibuat karena di luar scope. (4) Alamat, telepon, dan email masih dummy dan harus diganti data asli sebelum rilis. (5) Endpoint admin memakai autentikasi Bearer token dari tabel admin_users; mekanisme token (JWT atau session) perlu disepakati dengan senior. (6) Rate limiting pada endpoint POST publik disarankan untuk mencegah spam. (7) Penyimpanan data pribadi pada contact_messages perlu dicek ulang terhadap kebijakan privasi, karena BRD menyatakan halaman tidak mengumpulkan data pribadi.

| Method | Path | Auth | Keterangan | Story |
|---|---|---|---|---|
| POST | `/api/contact-messages` | none | Menyimpan pesan dari form kontak. Validasi: name wajib (2-100 karakter), email wajib dan format valid, phone opsional (hanya angka, spasi, +, -, maks 20 karakter), message wajib (10-1000 karakter). | US-07 |
| GET | `/api/menu-items` | none | Mengambil daftar menu kopi aktif beserta harga dan deskripsi, diurutkan berdasarkan sort_order. | US-02 |
| POST | `/api/newsletter-subscriptions` | none | Mendaftarkan email untuk menerima kabar terbaru dari Leonard Coffee Shop. Email yang sudah terdaftar tidak dibuat ulang. | - |
| GET | `/api/admin/contact-messages` | admin | Admin melihat daftar pesan kontak dengan paginasi dan filter status. | - |
| PATCH | `/api/admin/contact-messages/:id` | admin | Admin mengubah status pesan kontak (baru, dibaca, dibalas). | - |

### POST /api/contact-messages
Menyimpan pesan dari form kontak. Validasi: name wajib (2-100 karakter), email wajib dan format valid, phone opsional (hanya angka, spasi, +, -, maks 20 karakter), message wajib (10-1000 karakter).

Request:
```json
{
  "name": "Budi Santoso",
  "email": "budi@example.com",
  "phone": "0812-3456-7890",
  "message": "Halo, apakah Leonard Coffee Shop buka di hari Minggu?"
}
```

Respon 201:
```json
{
  "id": 1,
  "status": "baru",
  "created_at": "2025-01-15T09:30:00Z"
}
```

### GET /api/menu-items
Mengambil daftar menu kopi aktif beserta harga dan deskripsi, diurutkan berdasarkan sort_order.

Respon 200:
```json
{
  "items": [
    {
      "id": 1,
      "name": "Espresso",
      "description": "Shot kopi pekat dengan rasa kuat dan aroma yang tajam.",
      "price_idr": 18000,
      "image_url": null
    },
    {
      "id": 2,
      "name": "Americano",
      "description": "Espresso dengan air panas untuk rasa yang ringan dan bersih.",
      "price_idr": 20000,
      "image_url": null
    },
    {
      "id": 3,
      "name": "Latte",
      "description": "Espresso lembut berpadu susu segar dengan busa tipis.",
      "price_idr": 25000,
      "image_url": null
    },
    {
      "id": 4,
      "name": "Aren Latte",
      "description": "Latte dengan gula aren khas yang manis dan gurih.",
      "price_idr": 28000,
      "image_url": null
    }
  ]
}
```

### POST /api/newsletter-subscriptions
Mendaftarkan email untuk menerima kabar terbaru dari Leonard Coffee Shop. Email yang sudah terdaftar tidak dibuat ulang.

Request:
```json
{
  "email": "sari@example.com"
}
```

Respon 201:
```json
{
  "id": 1,
  "email": "sari@example.com",
  "subscribed_at": "2025-01-15T09:35:00Z"
}
```

### GET /api/admin/contact-messages
Admin melihat daftar pesan kontak dengan paginasi dan filter status.

Respon 200:
```json
{
  "items": [
    {
      "id": 1,
      "name": "Budi Santoso",
      "email": "budi@example.com",
      "phone": "0812-3456-7890",
      "message": "Halo, apakah Leonard Coffee Shop buka di hari Minggu?",
      "status": "baru",
      "created_at": "2025-01-15T09:30:00Z"
    }
  ],
  "page": 1,
  "per_page": 20,
  "total": 1
}
```

### PATCH /api/admin/contact-messages/:id
Admin mengubah status pesan kontak (baru, dibaca, dibalas).

Request:
```json
{
  "status": "dibaca"
}
```

Respon 200:
```json
{
  "id": 1,
  "status": "dibaca",
  "updated_at": "2025-01-15T10:00:00Z"
}
```

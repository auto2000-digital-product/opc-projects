<!-- API-Spec v1 · ditulis oleh tim OPC -->
# API Spec v1

Status: **Draft** · Penulis: Arif (Backend)

## API Spec

Keputusan desain: (1) Validasi nomor HP dilakukan di server dengan regex yang sama dengan frontend, dan juga dijaga oleh CHECK di database. (2) Tanggal test drive dibandingkan dengan tanggal hari ini zona Asia/Jakarta. (3) consent_given wajib true dan consent_at dicatat sebagai bukti persetujuan UU PDP. (4) Kolom data pribadi tidak dicetak ke log aplikasi. (5) Masa simpan dan penanggung jawab data belum ditetapkan klien, sehingga perlu konfirmasi sebelum produksi. (6) Disarankan rate limit pada endpoint POST. (7) Mohon dicatat bahwa tema Toko & fashion belum sesuai dengan usaha dealer mobil, sehingga perlu konfirmasi klien. (8) Semua data mobil, testimoni, dan kontak bersifat contoh/fiktif. (9) Kode ditulis saja, tidak dijalankan sesuai BRD.

| Method | Path | Auth | Keterangan | Story |
|---|---|---|---|---|
| POST | `/api/contact-messages` | none | Menyimpan pesan dari form kontak | US-08 |
| POST | `/api/test-drive-bookings` | none | Menyimpan booking test drive dari form booking | US-02 |
| GET | `/api/cars` | none | Daftar model mobil yang aktif untuk ditampilkan di landing page | US-05 |
| GET | `/api/testimonials` | none | Daftar testimoni pelanggan yang sudah dipublikasikan (maksimal 3) | US-07 |
| GET | `/api/admin/test-drive-bookings` | admin | Admin melihat daftar booking test drive terbaru untuk ditindaklanjuti dalam 1 hari kerja | US-02 |

### POST /api/contact-messages
Menyimpan pesan dari form kontak

Request:
```json
{
  "name": "Budi Santoso",
  "email": "budi@contoh.id",
  "phone": "081234567890",
  "message": "Apakah tersedia test drive di akhir pekan?"
}
```

Respon 201:
```json
{
  "id": 1,
  "status": "received",
  "created_at": "2025-01-15T09:00:00+07:00"
}
```

### POST /api/test-drive-bookings
Menyimpan booking test drive dari form booking

Request:
```json
{
  "name": "Siti Rahma",
  "phone": "081298765432",
  "preferred_date": "2025-02-10",
  "car_model": "Model A (contoh)",
  "consent": true,
  "notes": "Mohon hubungi pagi hari"
}
```

Respon 201:
```json
{
  "id": 12,
  "status": "submitted",
  "created_at": "2025-01-15T09:05:00+07:00"
}
```

### GET /api/cars
Daftar model mobil yang aktif untuk ditampilkan di landing page

Respon 200:
```json
{
  "data": [
    {
      "id": 1,
      "name": "Model A (contoh)",
      "type": "Hatchback",
      "price_from": 250000000,
      "image_url": "/img/placeholder-car.jpg",
      "image_alt": "Placeholder mobil Model A (contoh)"
    }
  ]
}
```

### GET /api/testimonials
Daftar testimoni pelanggan yang sudah dipublikasikan (maksimal 3)

Respon 200:
```json
{
  "data": [
    {
      "id": 1,
      "customer_name": "Sari (contoh)",
      "city": "Bandung",
      "quote": "Proses test drive cepat dan tim menjelaskan semuanya dengan jelas."
    }
  ]
}
```

### GET /api/admin/test-drive-bookings
Admin melihat daftar booking test drive terbaru untuk ditindaklanjuti dalam 1 hari kerja

Respon 200:
```json
{
  "data": [
    {
      "id": 12,
      "name": "Siti Rahma",
      "phone": "081298765432",
      "preferred_date": "2025-02-10",
      "car_model": "Model A (contoh)",
      "status": "submitted",
      "created_at": "2025-01-15T09:05:00+07:00"
    }
  ],
  "next_cursor": null
}
```

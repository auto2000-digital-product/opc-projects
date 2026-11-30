<!-- DB-Schema v1 · ditulis oleh tim OPC -->
# DB Schema v1

Status: **Draft** · Penulis: Arif (Backend)

## Skema database

```sql
-- Pesan dari form kontak di bagian Kontak
CREATE TABLE contact_messages (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NULL, CHECK (phone ~ '^(08[0-9]{8,11}|\+62[0-9]{8,12})$'),
  message TEXT NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'received',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Daftar model mobil di landing page (data contoh sampai dikonfirmasi klien)
CREATE TABLE cars (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  type VARCHAR(50) NOT NULL,
  price_from BIGINT NOT NULL, CHECK (price_from >= 0),
  image_url TEXT NULL,
  image_alt TEXT NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT true,
  sort_order INTEGER NOT NULL DEFAULT 0
);

-- Booking test drive dari form, termasuk bukti persetujuan data
CREATE TABLE test_drive_bookings (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  phone VARCHAR(20) NOT NULL, CHECK (phone ~ '^(08[0-9]{8,11}|\+62[0-9]{8,12})$'),
  preferred_date DATE NOT NULL,
  car_id INTEGER NULL, REFERENCES cars(id) ON DELETE SET NULL,
  car_model VARCHAR(100) NOT NULL,
  notes TEXT NULL,
  consent_given BOOLEAN NOT NULL, CHECK (consent_given = true),
  consent_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  status VARCHAR(20) NOT NULL DEFAULT 'submitted',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Testimoni pelanggan (contoh sampai dikonfirmasi klien)
CREATE TABLE testimonials (
  id SERIAL PRIMARY KEY,
  customer_name VARCHAR(100) NOT NULL,
  city VARCHAR(100) NOT NULL,
  quote TEXT NOT NULL,
  is_published BOOLEAN NOT NULL DEFAULT false,
  sort_order INTEGER NOT NULL DEFAULT 0
);

-- Akun admin untuk melihat booking dan pesan
CREATE TABLE admin_users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

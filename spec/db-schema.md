<!-- DB-Schema v1 · ditulis oleh tim OPC -->
# DB Schema v1

Status: **Draft** · Penulis: Arif (Backend)

## Skema database

```sql
-- Menyimpan pesan dari form kontak untuk ditindaklanjuti admin.
CREATE TABLE contact_messages (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NULL,
  message TEXT NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'baru' CHECK (status IN ('baru','dibaca','dibalas')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NULL
);

-- Menyimpan 4 menu kopi beserta harga dan deskripsi singkat.
CREATE TABLE menu_items (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  description VARCHAR(255) NOT NULL,
  price_idr INTEGER NOT NULL CHECK (price_idr > 0),
  image_url VARCHAR(255) NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE
);

-- Menyimpan email pendaftar newsletter.
CREATE TABLE newsletter_subscribers (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  subscribed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  is_active BOOLEAN NOT NULL DEFAULT TRUE
);

-- Akun admin untuk mengakses endpoint /api/admin. Password disimpan sebagai hash.
CREATE TABLE admin_users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

<!-- PRD v1 · ditulis oleh tim OPC -->
# PRD v1

Status: **Approved** · Penulis: Sari (PM)

## Ringkasan
Landing page satu halaman untuk Leonard Coffee Shop di Jakarta Utara. Halaman memperkenalkan coffee shop, menampilkan 4 menu kopi beserta harga dan deskripsi singkat, serta menyediakan lokasi dan kontak WhatsApp. Gaya visual modern, hangat, dan kasual dengan warna hitam, hijau army, dan putih.

## Tujuan & Metrik Sukses
- Memperkenalkan Leonard Coffee Shop kepada calon pengunjung. Metrik: hero, menu, lokasi, dan kontak tampil lengkap di seluruh browser uji utama.
- Menampilkan menu kopi utama beserta harganya. Metrik: 4 dari 4 menu tampil dengan harga dan deskripsi.
- Memudahkan menemukan lokasi dan menghubungi. Metrik: tombol WhatsApp dan alamat terlihat dalam 2 layar pertama di HP 375px; klik tombol WhatsApp membuka chat dengan nomor yang benar.
- Performa: skor Lighthouse Performance mobile minimal 85.

## Target Pengguna
Mahasiswa dan pegawai muda di Jakarta Utara yang sebagian besar membuka situs lewat HP. Mereka mencari kopi yang terjangkau dan ingin cepat mengetahui menu, lokasi, serta cara menghubungi.

## Ruang Lingkup
**Termasuk:** hero, menu 4 kopi (espresso, latte, americano, aren latte), lokasi dan jam buka, kontak WhatsApp, tampilan responsif 375px dan 1280px.

**Tidak termasuk:** backend dan database dijalankan (hanya ditulis sebagai kode), pemesanan atau pembayaran online, reservasi tempat, halaman lain selain landing page, foto galeri khusus (kecuali disediakan klien).

## Fitur & Prioritas
| ID | Fitur | Prioritas MoSCoW | Alasan bisnis |
|---|---|---|---|
| F1 | Hero dengan nama dan tagline Leonard Coffee Shop | Must | Kesan pertama dan identitas brand |
| F2 | Menu 4 kopi dengan harga dan deskripsi singkat | Must | Tujuan utama menampilkan menu |
| F3 | Tombol kontak WhatsApp | Must | Jalur utama calon pengunjung untuk menghubungi |
| F4 | Info alamat dan jam buka | Must | Informasi dasar untuk datang |
| F5 | Bagian lokasi dengan tautan peta | Should | Memudahkan pengunjung menemukan tempat |
| F6 | Bagian kontak (WhatsApp, email, alamat) | Must | Memenuhi tujuan menghubungi coffee shop |
| F7 | Tampilan responsif 375px dan 1280px | Must | Mayoritas target mengakses lewat HP |
| F8 | Foto produk placeholder | Should | Visual tetap menarik sambil menunggu foto klien |
| F9 | Navigasi anchor sticky | Could | Memudahkan berpindah antar bagian |

## Struktur Halaman
1. **Hero:** nama Leonard Coffee Shop, tagline singkat, tombol utama WhatsApp.
2. **Menu:** kartu untuk Espresso (Rp18.000), Americano (Rp20.000), Latte (Rp25.000), Aren Latte (Rp28.000), masing-masing dengan deskripsi singkat dan placeholder foto.
3. **Lokasi:** alamat (dummy), jam buka 08.00 - 22.00 setiap hari (dummy), tautan peta.
4. **Kontak:** tombol WhatsApp (0812-3456-7890, dummy), email (hello@leonardcoffee.example, dummy), alamat.
5. **Footer:** nama coffee shop dan hak cipta.

## Kebutuhan Non-fungsional
- **Mobile:** layout tanpa elemen terpotong di 375px dan 1280px; tombol minimal 44px untuk sentuhan.
- **Kecepatan:** gambar dikompres dan memakai lazy loading; Lighthouse Performance mobile minimal 85.
- **Aksesibilitas:** kontras teks terhadap latar minimal WCAG AA; atribut alt pada gambar; navigasi dapat dipakai keyboard.
- **SEO:** tag title dan meta description dalam Bahasa Indonesia; heading berurutan; data alamat terstruktur.

## Definition of Done
- DoD-1 Halaman menampilkan hero, menu 4 kopi (espresso, latte, americano, aren latte) dengan harga dan deskripsi singkat, lokasi, dan kontak
- DoD-2 Tampilan rapi di HP 375px dan desktop 1280px tanpa elemen terpotong
- DoD-3 Warna hitam, hijau army, dan putih konsisten di seluruh halaman
- DoD-4 Tombol WhatsApp berfungsi dan membuka chat dengan nomor yang benar
- DoD-5 Seluruh teks berbahasa Indonesia dan bebas typo
- DoD-6 Lulus semua test QA frontend tanpa error kritis

## Asumsi & Risiko
**Asumsi:**
- Harga menu, alamat, nomor WhatsApp, jam buka, dan email masih dummy dan akan diganti data asli.
- Belum ada foto produk; memakai placeholder sampai klien mengirim foto.
- Logo belum tersedia; nama Leonard Coffee Shop dipakai sebagai teks.

**Risiko:**
- Data dummy terlupa diganti sebelum go-live: pastikan checklist konfirmasi data sebelum rilis.
- Foto klien terlambat: halaman tetap berfungsi dengan placeholder, tetapi kesan visual berkurang.
- Nomor WhatsApp salah: DoD-4 wajib diuji ulang setelah nomor asli tersedia.

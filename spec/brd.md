<!-- BRD v1 · ditulis oleh tim OPC -->
# BRD v1

Status: **Draft** · Penulis: Bima (BPA)

## Latar Belakang Bisnis
Leonard Coffee Shop adalah coffee shop di Jakarta Utara yang membutuhkan kehadiran online sederhana untuk memperkenalkan menu, harga, lokasi, dan cara menghubungi. Landing page satu halaman ini menjadi kanal informasi utama bagi calon pengunjung.

## Masalah & Peluang
Mahasiswa dan pegawai muda mencari kopi yang terjangkau, dan sebagian besar membuka informasi lewat HP. Saat ini belum ada sumber informasi terpusat untuk menu, harga, lokasi, dan kontak. Peluangnya adalah halaman yang cepat, ringkas, dan mudah dipakai di HP.

## Tujuan Bisnis (SMART)
- T1: Dalam satu bulan setelah rilis, hero, menu, lokasi, dan kontak tampil lengkap di browser uji utama.
- T2: Sebelum go-live, 4 dari 4 menu (espresso, latte, americano, aren latte) tampil dengan harga dan deskripsi.
- T3: Sebelum go-live, tombol WhatsApp dan alamat terlihat dalam 2 layar pertama di HP 375px, dan klik tombol membuka chat dengan nomor yang benar.
- T4: Sebelum go-live, skor Lighthouse Performance mobile minimal 85.

## Stakeholder
| Pihak | Kepentingan |
|---|---|
| Pemilik Leonard Coffee Shop | Menampilkan menu dan meningkatkan kunjungan |
| Calon pengunjung (mahasiswa, pegawai muda) | Cepat melihat menu, harga, lokasi, dan cara menghubungi |
| Tim Digital Product Solution | Menyelesaikan landing page sesuai PRD dan DoD |
| Tim QA | Memastikan halaman bebas error kritis di HP dan desktop |

## Proses Saat Ini vs Proses Baru
Saat ini:
1. Calon pengunjung mencari informasi coffee shop tanpa sumber terpusat.
2. Harga, jam buka, dan lokasi harus ditanyakan langsung.

Baru:
1. Pengunjung membuka landing page dari HP.
2. Pengunjung melihat hero dengan nama dan tagline.
3. Pengunjung menggulir ke bagian menu dan membaca 4 kopi beserta harga.
4. Pengunjung memeriksa alamat dan jam buka di bagian lokasi.
5. Pengunjung menekan tombol WhatsApp.
6. Chat WhatsApp terbuka dengan nomor coffee shop.

## Kebutuhan Bisnis
| ID | Kebutuhan | Fitur PRD terkait |
|---|---|---|
| BR-1 | Calon pengunjung mengenal identitas Leonard Coffee Shop | F1 |
| BR-2 | Calon pengunjung melihat 4 menu kopi dengan harga dan deskripsi | F2, F8 |
| BR-3 | Calon pengunjung menghubungi coffee shop lewat WhatsApp | F3, F6 |
| BR-4 | Calon pengunjung mengetahui alamat dan jam buka | F4, F5 |
| BR-5 | Halaman dapat dibuka dengan nyaman di HP dan desktop | F7 |
| BR-6 | Navigasi antar bagian memudahkan pembacaan | F9 |

## Aturan Bisnis
- Harga, alamat, nomor WhatsApp, jam buka, dan email masih dummy dan wajib diganti data asli sebelum rilis.
- Nomor WhatsApp wajib diuji ulang setelah nomor asli tersedia.
- Jam buka yang ditampilkan adalah 08.00 - 22.00 setiap hari (dummy).
- Tombol WhatsApp hanya membuka chat; tidak ada pemesanan, pembayaran, atau reservasi online.
- Tidak ada form input pada halaman ini, sehingga tidak ada validasi form.
- Jam balas WhatsApp ditentukan oleh pemilik usaha dan belum ditetapkan.

## Data yang Dikumpulkan & Privasi
- Halaman tidak mengumpulkan data pribadi pengunjung karena tidak memiliki form.
- Informasi yang ditampilkan adalah data bisnis.
- Penggunaan alat analitik atau cookie belum diputuskan dan perlu persetujuan klien.
- Percakapan melalui WhatsApp tunduk pada kebijakan privasi WhatsApp.

## Kriteria Penerimaan Bisnis
- Hero, menu 4 kopi, lokasi, dan kontak tampil lengkap (DoD-1).
- Tampilan rapi di 375px dan 1280px tanpa elemen terpotong (DoD-2).
- Warna hitam, hijau army, dan putih konsisten (DoD-3).
- Tombol WhatsApp membuka chat dengan nomor yang benar (DoD-4).
- Seluruh teks berbahasa Indonesia dan bebas typo (DoD-5).
- Lulus QA frontend tanpa error kritis (DoD-6).
- Checklist konfirmasi data dummy sudah selesai sebelum rilis.

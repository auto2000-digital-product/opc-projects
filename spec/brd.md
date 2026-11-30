<!-- BRD v1 · ditulis oleh tim OPC -->
# BRD v1

Status: **Draft** · Penulis: Bima (BPA)

## Latar Belakang Bisnis
Auto2000 (dealer mobil, merek belum ditentukan) membutuhkan landing page satu halaman untuk menjangkau publik umum yang ingin membeli atau mencoba mobil. Halaman ini menjadi kanal utama untuk memperoleh booking test drive.

## Masalah & Peluang
- Mayoritas calon pembeli diperkirakan mengakses dari HP, sementara belum ada jalur pemesanan test drive yang ringkas (asumsi tim).
- Peluang: halaman ringkas dengan form booking, tombol WhatsApp, dan telepon dapat mempercepat keputusan calon pembeli.

## Tujuan Bisnis (SMART)
- **T1:** Form booking test drive terkirim minimal 20 kali per bulan selama 3 bulan pertama (usulan tim, perlu konfirmasi klien).
- **T2:** Rasio kunjungan ke klik form, WhatsApp, atau telepon minimal 5% (usulan tim).
- **T3:** Halaman terbuka di bawah 3 detik pada 4G (PageSpeed mobile) dan skor Lighthouse Performance mobile minimal 85.

## Stakeholder
| Pihak | Kepentingan |
|---|---|
| Klien (Auto2000) | Jumlah booking test drive dan citra dealer terpercaya |
| Calon pembeli | Informasi mobil jelas, booking mudah dari HP |
| Tim Digital Product Solution | Deliverable sesuai DoD dan scope |
| Tim backend | Menulis endpoint form (tidak dijalankan) |

## Proses Saat Ini vs Proses Baru
**Saat ini:** Belum ada halaman khusus; calon pembeli harus mencari dan menghubungi dealer secara manual (asumsi).

**Proses baru:**
1. Pengunjung membuka landing page dari HP dalam waktu di bawah 3 detik.
2. Pengunjung membaca hero dan menekan CTA Booking Test Drive.
3. Pengunjung melihat profil dealer dan daftar mobil.
4. Pengunjung membaca testimoni.
5. Pengunjung mengisi form (nama, nomor HP, tanggal, model mobil) dan mencentang persetujuan data.
6. Data terkirim ke endpoint dan konfirmasi tampil.
7. Alternatif: pengunjung menghubungi dealer lewat WhatsApp atau telepon di bagian kontak.

## Kebutuhan Bisnis
| ID | Kebutuhan | Fitur PRD terkait |
|---|---|---|
| BR-1 | Hero dengan CTA menuju form booking | F1 |
| BR-2 | Informasi dealer yang membangun kepercayaan | F2 |
| BR-3 | Daftar mobil yang jelas | F3 |
| BR-4 | Bukti sosial dari pelanggan | F4 |
| BR-5 | Form booking tervalidasi dan terkirim | F5 |
| BR-6 | Jalur cepat WhatsApp dan telepon | F6 |
| BR-7 | Informasi kontak lengkap | F7 |
| BR-8 | Tampilan responsif mobile-first | F8 |
| BR-9 | Navigasi sticky ke tiap bagian (opsional) | F9 |

## Aturan Bisnis
- Nama, nomor HP, tanggal, dan model mobil wajib diisi.
- Nomor HP harus format Indonesia yang valid (diawali 08 atau +62) (usulan tim).
- Tanggal test drive tidak boleh tanggal yang sudah lewat.
- Checkbox persetujuan data wajib dicentang sebelum form dapat dikirim.
- Target waktu balasan booking: usulan tim 1 hari kerja, dalam jam buka Senin-Sabtu 08.00-17.00; perlu konfirmasi klien.
- Info kontak, nama mobil, dan harga bersifat contoh atau fiktif sampai dikonfirmasi klien.

## Data yang Dikumpulkan & Privasi
Data: nama, nomor HP, tanggal test drive, dan model mobil. Persetujuan eksplisit wajib sebelum pengiriman sesuai UU Perlindungan Data Pribadi. Data hanya digunakan untuk keperluan booking. Masa simpan dan penanggung jawab data perlu ditetapkan klien. Sistem pembayaran dan kredit online berada di luar scope.

## Kriteria Penerimaan Bisnis
- Form booking tervalidasi dan data terkirim (DoD-1).
- Tampil baik di layar 375px tanpa geser ke samping (DoD-2).
- Bagian hero, tentang, daftar mobil, testimoni, dan kontak tampil lengkap (DoD-3).
- Tombol WhatsApp dan telepon berfungsi (DoD-4).
- Halaman terbuka dalam waktu di bawah 3 detik (DoD-5).
- Lulus semua test QA (DoD-6).

**Risiko terbuka:** tema Toko & fashion belum sesuai dengan usaha dealer mobil dan perlu konfirmasi klien; endpoint form belum tersedia; foto mobil masih placeholder sehingga kesan visual dan konversi dapat lebih rendah.

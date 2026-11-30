<!-- PRD v1 · ditulis oleh tim OPC -->
# PRD v1

Status: **Approved** · Penulis: Sari (PM)

## Ringkasan
Landing page satu halaman untuk dealer Auto2000 (merek mobil belum ditentukan), ditujukan ke publik umum. Tujuan utama: calon pembeli mengisi form booking test drive. Desain orisinal, modern, bersih, dan responsif di HP.

## Tujuan & Metrik Sukses
- Form booking test drive terkirim minimal 20 kali per bulan selama 3 bulan pertama (usulan tim, perlu konfirmasi klien).
- Rasio kunjungan ke klik form, WhatsApp, atau telepon minimal 5% (usulan tim).
- Halaman terbuka di bawah 3 detik pada jaringan 4G (diukur dengan PageSpeed Insights mode mobile).
- Skor Lighthouse Performance mobile minimal 85.
- Tidak ada horizontal scroll pada lebar 375px.

## Target Pengguna
Publik umum (perkiraan usia 25-55 tahun) yang ingin membeli atau mencoba mobil. Mayoritas diperkirakan mengakses lewat HP.

## Ruang Lingkup
**Termasuk:** landing page satu halaman dengan enam bagian, form booking test drive, tombol WhatsApp dan telepon, desain responsif, kode frontend. Backend dan database hanya ditulis sebagai kode, tidak dijalankan.

**Tidak termasuk:** meniru situs auto2000.co.id secara identik, sistem pembayaran atau kredit online, halaman lain selain landing page.

## Fitur & Prioritas
| ID | Fitur | Prioritas MoSCoW | Alasan bisnis |
|---|---|---|---|
| F1 | Hero dengan CTA Booking Test Drive | Must | Kesan pertama dan jalur utama ke konversi |
| F2 | Bagian Tentang dealer | Must | Membangun kepercayaan (terpercaya) |
| F3 | Daftar mobil (kartu model) | Must | Menampilkan produk dengan jelas |
| F4 | Testimoni | Should | Bukti sosial untuk mendorong keputusan |
| F5 | Form booking test drive dengan validasi dan pengiriman data | Must | Tujuan utama halaman |
| F6 | Tombol WhatsApp dan telepon | Must | Jalur kontak cepat dari HP |
| F7 | Bagian Kontak (alamat, email, jam buka) | Must | Informasi dasar dealer |
| F8 | Desain responsif mobile-first | Must | Mayoritas pengunjung dari HP |
| F9 | Navigasi sticky ke tiap bagian | Could | Memudahkan pindah bagian di layar kecil |

## Struktur Halaman
1. **Hero:** headline, subheadline, CTA Booking Test Drive yang menuju ke form, placeholder foto mobil.
2. **Tentang:** profil singkat dealer, keunggulan layanan, jam buka.
3. **Daftar Mobil:** kartu contoh model dengan nama, tipe, dan harga mulai dari (contoh), placeholder gambar.
4. **Testimoni:** tiga kutipan contoh dengan nama dan kota.
5. **Booking Test Drive:** field nama, nomor HP, tanggal, model mobil; validasi; checkbox persetujuan data; tombol kirim.
6. **Kontak:** telepon, WhatsApp, alamat, email, jam buka, placeholder peta, tombol WhatsApp dan telepon.

## Kebutuhan Non-fungsional
- **Mobile:** tampil baik mulai 375px tanpa horizontal scroll; target sentuh minimal 44x44 px.
- **Kecepatan:** LCP di bawah 2,5 detik; gambar dikompres dan lazy load.
- **Aksesibilitas:** kontras teks minimal WCAG AA, label pada setiap field form, alt text pada gambar, urutan fokus keyboard jelas.
- **SEO:** title dan meta description, heading semantik (satu H1), Open Graph, data alamat sesuai format bisnis lokal.

## Definition of Done
- **DoD-1** Form booking test drive tervalidasi (nama, nomor HP, tanggal, model mobil) dan data terkirim
- **DoD-2** Tampil baik di layar HP 375px tanpa geser ke samping
- **DoD-3** Bagian hero, tentang, daftar mobil, testimoni, dan kontak tampil lengkap
- **DoD-4** Tombol WhatsApp dan telepon berfungsi
- **DoD-5** Halaman terbuka dalam waktu kurang dari 3 detik
- **DoD-6** Lulus semua test QA

## Asumsi & Risiko
- **Asumsi:** nama Auto2000 dipakai dengan izin merek yang sudah ada atau akan diurus klien; logo dan foto mobil memakai placeholder; info kontak bersifat fiktif; daftar mobil berisi contoh; palet netral dengan aksen biru tua diusulkan tim.
- **Risiko 1:** tema Toko & fashion tidak sesuai dengan usaha dealer mobil. Perlu konfirmasi klien sebelum desain final.
- **Risiko 2:** merek mobil belum ditentukan, sehingga konten produk bisa berubah.
- **Risiko 3:** endpoint pengiriman form belum tersedia karena backend tidak dijalankan. Data pribadi perlu persetujuan eksplisit sesuai UU Perlindungan Data Pribadi.
- **Risiko 4:** tanpa foto mobil asli, kesan visual dan konversi bisa lebih rendah.

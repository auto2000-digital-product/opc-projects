<!-- User-Stories v1 · ditulis oleh tim OPC -->
# User Stories v1

Status: **Approved** · Penulis: Bima (BPA)

## User Stories (9)

| ID | Sebagai | Saya ingin | Agar | Prioritas | Section |
|---|---|---|---|---|---|
| US-01 | calon pembeli mobil yang membuka halaman dari HP | melihat headline, subheadline, dan tombol Booking Test Drive yang jelas di bagian atas halaman | saya langsung tahu dealer ini menawarkan test drive dan bisa memulai booking tanpa banyak menggulir | Must | hero |
| US-02 | calon pembeli yang mengisi form booking test drive | mendapat pesan validasi yang jelas pada setiap field nama, nomor HP, tanggal, dan model mobil | saya bisa memperbaiki isian sebelum mengirim dan tidak kehilangan waktu | Must | booking |
| US-03 | calon pembeli yang akan mengirim data pribadi | melihat dan menyetujui checkbox persetujuan penggunaan data sebelum data dikirim | data saya diproses sesuai persetujuan eksplisit dan sejalan dengan UU Perlindungan Data Pribadi | Must | booking |
| US-04 | calon pembeli yang ingin cepat menghubungi dealer dari HP | menekan tombol WhatsApp atau telepon yang mudah dijangkau jempol | saya bisa langsung bertanya atau menjadwalkan test drive tanpa mengisi form | Must | contact |
| US-05 | calon pembeli yang ingin melihat pilihan mobil | melihat kartu model mobil berisi nama, tipe, dan harga mulai dari | saya bisa membandingkan model dan memilih mobil yang akan saya coba | Must | cars |
| US-06 | calon pembeli yang belum mengenal dealer | membaca profil singkat dealer, keunggulan layanan, dan jam buka pada bagian Tentang | saya merasa percaya dan tahu kapan bisa datang atau menghubungi | Must | about |
| US-07 | calon pembeli yang ragu memilih dealer | membaca tiga testimoni pelanggan dengan nama dan kota | saya mendapat bukti sosial yang membantu saya memutuskan booking | Should | testimonials |
| US-08 | calon pembeli yang ingin mencari informasi dealer | melihat alamat, email, jam buka, dan placeholder peta pada bagian Kontak | saya tahu lokasi dealer dan cara menghubunginya | Must | contact |
| US-09 | pengunjung yang membuka halaman dari HP dengan layar kecil | seluruh halaman tampil rapi dan dapat digunakan tanpa geser ke samping mulai dari lebar 375px | saya bisa membaca dan mengisi form tanpa kesulitan | Must | global |

## Acceptance Criteria

### US-01 · melihat headline, subheadline, dan tombol Booking Test Drive yang jelas di bagian atas halaman
- Given halaman dibuka pada lebar layar 375px, When hero termuat, Then headline, subheadline, dan tombol Booking Test Drive terlihat di area awal layar tanpa perlu menggulir
- When saya menekan tombol Booking Test Drive, Then halaman berpindah ke bagian form booking test drive
- Given foto mobil masih placeholder, When hero ditampilkan, Then gambar placeholder memiliki atribut alt text yang deskriptif

### US-02 · mendapat pesan validasi yang jelas pada setiap field nama, nomor HP, tanggal, dan model mobil
- Given form booking terbuka, When saya mengirim form dengan field nama, nomor HP, tanggal, atau model mobil kosong, Then form tidak terkirim dan pesan error muncul di dekat field yang bermasalah
- Given saya mengisi nomor HP dengan format tidak valid, When saya mengirim form, Then pesan error meminta format nomor HP yang benar tanpa menghapus isian lain
- Given setiap field form, When dilihat dengan pembaca layar, Then setiap field memiliki label yang terhubung
- Given tombol Kirim ditekan dengan isian lengkap dan valid, When form diproses, Then status pengiriman ditampilkan dan tombol tidak bisa ditekan dua kali

### US-03 · melihat dan menyetujui checkbox persetujuan penggunaan data sebelum data dikirim
- Given checkbox persetujuan data belum dicentang, When saya menekan Kirim, Then form tidak terkirim dan saya diminta menyetujui terlebih dahulu
- Given checkbox persetujuan dicentang dan isian valid, When saya menekan Kirim, Then data dikirim ke endpoint pengiriman form dan saya melihat pesan konfirmasi berhasil
- Given endpoint belum tersedia atau pengiriman gagal, When form dikirim, Then saya melihat pesan gagal yang ramah dan data tidak dianggap terkirim

### US-04 · menekan tombol WhatsApp atau telepon yang mudah dijangkau jempol
- Given halaman dibuka di HP, When saya menekan tombol telepon, Then aplikasi telepon terbuka dengan nomor dealer yang benar
- Given halaman dibuka di HP, When saya menekan tombol WhatsApp, Then WhatsApp terbuka dengan nomor dealer yang benar
- Given tombol WhatsApp dan telepon ditampilkan, When diukur, Then ukuran area sentuh minimal 44x44 px

### US-05 · melihat kartu model mobil berisi nama, tipe, dan harga mulai dari
- Given bagian daftar mobil dimuat, When halaman ditampilkan, Then setiap kartu menampilkan nama model, tipe, dan harga mulai dari sebagai contoh
- Given kartu mobil memakai placeholder gambar, When gambar dimuat, Then gambar menggunakan lazy load dan memiliki alt text
- Given layar 375px, When daftar kartu ditampilkan, Then kartu tersusun vertikal tanpa geser ke samping

### US-06 · membaca profil singkat dealer, keunggulan layanan, dan jam buka pada bagian Tentang
- Given bagian Tentang ditampilkan, When saya membacanya, Then tersedia profil singkat dealer, minimal tiga keunggulan layanan, dan jam buka
- Given bagian Tentang dibaca dengan pembaca layar, When fokus berpindah ke heading, Then heading bagian menggunakan level semantik yang benar dan bukan H1 kedua

### US-07 · membaca tiga testimoni pelanggan dengan nama dan kota
- Given bagian testimoni ditampilkan, When halaman dimuat, Then tiga kutipan contoh tampil lengkap dengan nama dan kota
- Given kontras teks testimoni diukur, When dibandingkan dengan latar belakang, Then rasio kontras minimal memenuhi WCAG AA

### US-08 · melihat alamat, email, jam buka, dan placeholder peta pada bagian Kontak
- Given bagian Kontak ditampilkan, When halaman dimuat, Then alamat, email, telepon, dan jam buka tampil lengkap dengan data kontak fiktif sesuai asumsi
- Given data alamat ditampilkan, When diperiksa, Then format alamat mengikuti format bisnis lokal dan tersedia data terstruktur untuk SEO
- Given placeholder peta ditampilkan, When halaman dimuat, Then placeholder tidak menghambat LCP dan memiliki teks alternatif

### US-09 · seluruh halaman tampil rapi dan dapat digunakan tanpa geser ke samping mulai dari lebar 375px
- Given lebar viewport 375px, When seluruh halaman digulir, Then tidak ada horizontal scroll pada bagian mana pun
- Given halaman dibuka dengan jaringan 4G dan diukur dengan PageSpeed Insights mode mobile, When pengukuran selesai, Then halaman terbuka dalam waktu kurang dari 3 detik dengan LCP di bawah 2,5 detik dan skor Lighthouse Performance minimal 85
- Given navigasi keyboard atau pembaca layar, When fokus berpindah antarelemen, Then urutan fokus jelas dan terlihat

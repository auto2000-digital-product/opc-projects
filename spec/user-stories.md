<!-- User-Stories v1 · ditulis oleh tim OPC -->
# User Stories v1

Status: **Approved** · Penulis: Bima (BPA)

## User Stories (8)

| ID | Sebagai | Saya ingin | Agar | Prioritas | Section |
|---|---|---|---|---|---|
| US-01 | calon pengunjung Leonard Coffee Shop | melihat nama dan tagline Leonard Coffee Shop di bagian paling atas halaman | saya langsung mengenali identitas coffee shop tersebut saat pertama membuka situs | Must | hero |
| US-02 | calon pengunjung yang mencari kopi terjangkau | melihat 4 menu kopi (Espresso, Americano, Latte, Aren Latte) lengkap dengan harga dan deskripsi singkat | saya bisa memilih kopi yang sesuai dengan budget dan selera saya | Must | menu |
| US-03 | calon pengunjung | melihat foto placeholder pada setiap kartu menu | tampilan halaman tetap menarik sambil menunggu foto asli dari klien | Should | menu |
| US-04 | calon pengunjung | melihat alamat dan jam buka Leonard Coffee Shop di bagian lokasi | saya tahu di mana tempatnya dan kapan bisa datang | Must | lokasi |
| US-05 | calon pengunjung yang ingin menemukan tempat | membuka tautan peta dari bagian lokasi | saya bisa mendapatkan arah menuju coffee shop dengan mudah | Should | lokasi |
| US-06 | calon pengunjung di HP | menekan tombol WhatsApp yang langsung membuka chat dengan coffee shop | saya bisa menghubungi mereka tanpa harus menyalin nomor | Must | hero |
| US-07 | calon pengunjung | melihat bagian kontak berisi WhatsApp, email, dan alamat | saya bisa memilih cara menghubungi coffee shop yang paling nyaman | Must | kontak |
| US-08 | pengunjung yang membuka situs dari berbagai perangkat | halaman tampil rapi di HP 375px dan desktop 1280px dengan warna hitam, hijau army, dan putih yang konsisten | pengalaman di halaman terasa nyaman dan sesuai citra brand yang modern dan hangat | Must | hero |

## Acceptance Criteria

### US-01 · melihat nama dan tagline Leonard Coffee Shop di bagian paling atas halaman
- Given saya membuka landing page di HP 375px atau desktop 1280px, When halaman selesai dimuat, Then nama 'Leonard Coffee Shop' dan tagline singkat terlihat di layar pertama tanpa terpotong
- Given halaman hero tampil, When saya memeriksa teks, Then teks berbahasa Indonesia dan tidak ada typo
- Given halaman hero tampil, When saya memeriksa kontras teks terhadap latar, Then rasio kontras minimal memenuhi WCAG AA

### US-02 · melihat 4 menu kopi (Espresso, Americano, Latte, Aren Latte) lengkap dengan harga dan deskripsi singkat
- Given saya berada di bagian menu, When halaman ditampilkan, Then terdapat tepat 4 kartu kopi: Espresso (Rp18.000), Americano (Rp20.000), Latte (Rp25.000), dan Aren Latte (Rp28.000)
- Given setiap kartu menu tampil, When saya membaca kartu, Then setiap kartu memiliki nama, harga, dan deskripsi singkat yang sesuai data PRD
- Given bagian menu tampil di HP 375px, When saya menggulir halaman, Then kartu menu tersusun rapi tanpa elemen terpotong

### US-03 · melihat foto placeholder pada setiap kartu menu
- Given foto produk belum tersedia, When kartu menu dimuat, Then setiap kartu menampilkan placeholder gambar dengan atribut alt yang deskriptif
- Given placeholder gambar dimuat, When halaman dibuka, Then gambar memakai lazy loading dan dikompres
- Given foto klien sudah tersedia nanti, When file gambar diganti, Then placeholder dapat diganti tanpa mengubah struktur kartu menu

### US-04 · melihat alamat dan jam buka Leonard Coffee Shop di bagian lokasi
- Given saya membuka bagian lokasi, When halaman ditampilkan, Then alamat (dummy) dan jam buka 08.00 - 22.00 setiap hari terlihat jelas
- Given alamat ditampilkan, When saya memeriksa markup, Then data alamat ditulis dalam format terstruktur untuk SEO
- Given bagian lokasi tampil di HP 375px, When saya melihatnya, Then alamat dan jam buka terlihat dalam 2 layar pertama

### US-05 · membuka tautan peta dari bagian lokasi
- Given bagian lokasi tampil, When saya melihat tautan peta, Then tersedia tautan peta yang jelas dengan ukuran sentuh minimal 44px
- Given saya mengklik tautan peta, When peta dibuka, Then peta membuka lokasi Leonard Coffee Shop (dummy) di tab baru
- Given tautan peta dapat dipakai keyboard, When saya menekan Tab, Then tautan mendapat fokus yang terlihat

### US-06 · menekan tombol WhatsApp yang langsung membuka chat dengan coffee shop
- Given saya berada di hero, When saya melihat tombol utama WhatsApp, Then tombol tampil di layar pertama dengan ukuran minimal 44px
- Given saya mengklik tombol WhatsApp, When aplikasi atau web WhatsApp terbuka, Then chat terbuka dengan nomor 0812-3456-7890 (dummy) dan sesuai konfigurasi nomor final
- Given tombol WhatsApp tampil, When saya memeriksa tombol, Then tombol memiliki label teks yang jelas dan dapat diakses keyboard

### US-07 · melihat bagian kontak berisi WhatsApp, email, dan alamat
- Given saya membuka bagian kontak, When halaman ditampilkan, Then tombol WhatsApp (0812-3456-7890, dummy), email hello@leonardcoffee.example (dummy), dan alamat terlihat
- Given email ditampilkan, When saya mengklik email, Then aplikasi email terbuka dengan alamat tujuan yang benar
- Given bagian kontak tampil di HP 375px dan desktop 1280px, When saya melihatnya, Then tidak ada elemen yang terpotong

### US-08 · halaman tampil rapi di HP 375px dan desktop 1280px dengan warna hitam, hijau army, dan putih yang konsisten
- Given halaman dibuka di lebar 375px dan 1280px, When saya menggulir seluruh halaman, Then tidak ada elemen yang terpotong atau bertumpuk
- Given halaman ditampilkan, When saya memeriksa palet warna, Then warna hitam, hijau army, dan putih digunakan konsisten di semua bagian termasuk footer
- Given halaman diuji, When saya memeriksa skor Lighthouse Performance mobile, Then skor minimal 85 dan teks memenuhi kontras WCAG AA

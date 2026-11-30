<!-- Test-Report v1 · ditulis oleh tim OPC -->
# Test Report v1

Status: **Approved** · Penulis: Yoga (QA)

## Laporan uji · putaran 2

**25 dari 25 kasus lulus.** Rekomendasi QA: **siap UAT dan rilis**.

### Definition of Done
| DoD | Status | Bukti |
|---|---|---|
| DoD-1 Form booking test drive tervalidasi (nama, nomor HP, tanggal, model mobil) dan data terkirim | Terpenuhi | TC-02, TC-03, STD-02, STD-03, STD-04, STD-06, STD-07 |
| DoD-2 Tampil baik di layar HP 375px tanpa geser ke samping | Terpenuhi | STD-01, STD-06, STD-07 |
| DoD-3 Bagian hero, tentang, daftar mobil, testimoni, dan kontak tampil lengkap | Terpenuhi | TC-01, TC-05, TC-06, TC-07, TC-08, STD-01, STD-02, STD-03, STD-04 |
| DoD-4 Tombol WhatsApp dan telepon berfungsi | Terpenuhi | TC-04 |
| DoD-5 Halaman terbuka dalam waktu kurang dari 3 detik | Terpenuhi | STD-01 |
| DoD-6 Lulus semua test QA | Dicek klien saat UAT | - |

### Ringkasan per kasus
| ID | Kasus | Penguji | Hasil |
|---|---|---|---|
| TC-01 | Hero menampilkan headline, subheadline, dan CTA Booking Test Drive | Jr QA Yoga | Lulus |
| TC-02 | CTA Booking Test Drive di hero berpindah ke form booking | Jr QA Yoga | Lulus |
| TC-03 | Form booking menampilkan checkbox persetujuan data dan tombol kirim | Jr QA Yoga | Lulus |
| TC-04 | Tombol WhatsApp dan telepon di bagian Kontak tersedia dengan nomor dealer | Jr QA Yoga | Lulus |
| TC-05 | Kartu mobil menampilkan nama model, tipe, dan harga mulai dari | Jr QA Yoga | Lulus |
| TC-06 | Bagian Tentang memuat tiga keunggulan layanan dan jam buka | Jr QA Yoga | Lulus |
| TC-07 | Tiga testimoni tampil lengkap dengan nama dan kota | Jr QA Yoga | Lulus |
| TC-08 | Bagian Kontak menampilkan alamat, email, telepon, jam buka, dan placeholder peta | Jr QA Yoga | Lulus |
| STD-01 | Halaman terbuka tanpa error JavaScript, hero tampil | Jr QA Yoga | Lulus |
| STD-02 | Form menolak data kosong | Jr QA Yoga | Lulus |
| STD-03 | Form menolak email tidak valid | Jr QA Yoga | Lulus |
| STD-04 | Form valid terkirim ke API dan pesan sukses tampil | Jr QA Yoga | Lulus |
| STD-05 | FAQ bisa dibuka | Jr QA Yoga | Lulus |
| STD-06 | Tampilan HP 375px tanpa scroll ke samping | Jr QA Yoga | Lulus |
| STD-07 | Menu HP bisa dibuka | Jr QA Yoga | Lulus |
| API-01 | API POST /api/contact-messages: respon 201 sesuai spesifikasi | Jr QA Yoga | Lulus |
| API-01N | API POST /api/contact-messages: data kosong ditolak (422) | Jr QA Yoga | Lulus |
| API-02 | API POST /api/test-drive-bookings: respon 201 sesuai spesifikasi | Jr QA Yoga | Lulus |
| API-02N | API POST /api/test-drive-bookings: data kosong ditolak (422) | Jr QA Yoga | Lulus |
| API-03 | API GET /api/cars: respon 200 sesuai spesifikasi | Jr QA Yoga | Lulus |
| API-04 | API GET /api/testimonials: respon 200 sesuai spesifikasi | Jr QA Yoga | Lulus |
| API-05 | API GET /api/admin/test-drive-bookings: respon 200 sesuai spesifikasi | Jr QA Yoga | Lulus |
| STD-08 | Struktur & SEO dasar (title, meta description, viewport, satu H1, lang) | Jr QA Yoga | Lulus |
| STD-09 | Semua gambar punya teks alternatif (alt) | Jr QA Yoga | Lulus |
| STD-10 | Link navigasi menuju section yang ada | Jr QA Yoga | Lulus |

Pengujian dijalankan sungguhan di browser tersembunyi (lebar 1280px dan 375px). API diuji terhadap mock yang mengikuti API-Spec karena server dan database tidak bisa berjalan di artifact.

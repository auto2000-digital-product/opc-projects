<!-- Test-Report v1 · ditulis oleh tim OPC -->
# Test Report v1

Status: **Approved** · Penulis: Yoga (QA)

## Laporan uji · putaran 1

**24 dari 24 kasus lulus.** Rekomendasi QA: **siap UAT dan rilis**.

### Definition of Done
| DoD | Status | Bukti |
|---|---|---|
| DoD-1 Halaman menampilkan hero, menu 4 kopi (espresso, latte, americano, aren latte) dengan harga dan deskripsi singkat, lokasi, dan kontak | Terpenuhi | TC-01, TC-02, TC-03, TC-04, TC-06, TC-07, STD-02, STD-03, STD-04, STD-10 |
| DoD-2 Tampilan rapi di HP 375px dan desktop 1280px tanpa elemen terpotong | Terpenuhi | STD-01, STD-06, STD-07, API-01, API-01N, API-02, API-03, API-03N, API-04, API-05 |
| DoD-3 Warna hitam, hijau army, dan putih konsisten di seluruh halaman | Dicek klien saat UAT | - |
| DoD-4 Tombol WhatsApp berfungsi dan membuka chat dengan nomor yang benar | Terpenuhi | TC-05, STD-01 |
| DoD-5 Seluruh teks berbahasa Indonesia dan bebas typo | Dicek klien saat UAT | - |
| DoD-6 Lulus semua test QA frontend tanpa error kritis | Terpenuhi | STD-01 |

### Ringkasan per kasus
| ID | Kasus | Penguji | Hasil |
|---|---|---|---|
| TC-01 | Hero menampilkan nama dan tagline Leonard Coffee Shop | Jr QA Yoga | Lulus |
| TC-02 | Menu menampilkan 4 kopi dengan nama dan harga sesuai PRD | Jr QA Yoga | Lulus |
| TC-03 | Lokasi menampilkan alamat dan jam buka yang benar | Jr QA Yoga | Lulus |
| TC-04 | Tautan peta membuka lokasi Leonard Coffee Shop di tab baru | Jr QA Yoga | Lulus |
| TC-05 | Tombol WhatsApp di hero mengarah ke nomor yang benar | Jr QA Yoga | Lulus |
| TC-06 | CTA Hubungi Kami di hero menuju bagian kontak | Jr QA Yoga | Lulus |
| TC-07 | Bagian kontak menampilkan WhatsApp, email, dan alamat yang benar | Jr QA Yoga | Lulus |
| STD-01 | Halaman terbuka tanpa error JavaScript, hero tampil | Jr QA Yoga | Lulus |
| STD-02 | Form menolak data kosong | Jr QA Yoga | Lulus |
| STD-03 | Form menolak email tidak valid | Jr QA Yoga | Lulus |
| STD-04 | Form valid terkirim ke API dan pesan sukses tampil | Jr QA Yoga | Lulus |
| STD-05 | FAQ bisa dibuka | Jr QA Yoga | Lulus |
| STD-06 | Tampilan HP 375px tanpa scroll ke samping | Jr QA Yoga | Lulus |
| STD-07 | Menu HP bisa dibuka | Jr QA Yoga | Lulus |
| API-01 | API POST /api/contact-messages: respon 201 sesuai spesifikasi | Jr QA Yoga | Lulus |
| API-01N | API POST /api/contact-messages: data kosong ditolak (422) | Jr QA Yoga | Lulus |
| API-02 | API GET /api/menu-items: respon 200 sesuai spesifikasi | Jr QA Yoga | Lulus |
| API-03 | API POST /api/newsletter-subscriptions: respon 201 sesuai spesifikasi | Jr QA Yoga | Lulus |
| API-03N | API POST /api/newsletter-subscriptions: data kosong ditolak (422) | Jr QA Yoga | Lulus |
| API-04 | API GET /api/admin/contact-messages: respon 200 sesuai spesifikasi | Jr QA Yoga | Lulus |
| API-05 | API PATCH /api/admin/contact-messages/:id: respon 200 sesuai spesifikasi | Jr QA Yoga | Lulus |
| STD-08 | Struktur & SEO dasar (title, meta description, viewport, satu H1, lang) | Jr QA Yoga | Lulus |
| STD-09 | Semua gambar punya teks alternatif (alt) | Jr QA Yoga | Lulus |
| STD-10 | Link navigasi menuju section yang ada | Jr QA Yoga | Lulus |

Pengujian dijalankan sungguhan di browser tersembunyi (lebar 1280px dan 375px). API diuji terhadap mock yang mengikuti API-Spec karena server dan database tidak bisa berjalan di artifact.

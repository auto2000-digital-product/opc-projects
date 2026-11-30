<!-- Test-Cases v1 · ditulis oleh tim OPC -->
# Test Cases v1

Status: **Draft** · Penulis: Yoga (QA)

## Test case (22)

Disusun oleh **Jr QA Yoga** dari user story dan DoD, ditambah checklist standar QA (form, FAQ, HP, SEO, aksesibilitas) dan uji API terhadap mock sesuai API-Spec.

| ID | Kasus | Story | Langkah |
|---|---|---|---|
| TC-01 | Hero menampilkan headline, subheadline, dan CTA Booking Test Drive | US-01 | expect_visible [data-testid=hero] → expect_text → expect_text → expect_text |
| TC-02 | CTA Booking Test Drive di hero berpindah ke form booking | US-01 | expect_visible [data-testid=hero-cta] → click [data-testid=hero-cta] → expect_visible [data-testid=booking-form] |
| TC-03 | Form booking menampilkan checkbox persetujuan data dan tombol kirim | US-03 | expect_visible [data-testid=booking-form] → expect_text → expect_text |
| TC-04 | Tombol WhatsApp dan telepon di bagian Kontak tersedia dengan nomor dealer | US-04 | expect_visible [data-testid=section-contact] → expect_text → expect_text → expect_text |
| TC-05 | Kartu mobil menampilkan nama model, tipe, dan harga mulai dari | US-05 | expect_visible [data-testid=section-mobil] → expect_count [data-testid=feature-item] → expect_text → expect_text → expect_text → expect_text |
| TC-06 | Bagian Tentang memuat tiga keunggulan layanan dan jam buka | US-06 | expect_visible [data-testid=section-tentang] → expect_text → expect_text → expect_text → expect_text |
| TC-07 | Tiga testimoni tampil lengkap dengan nama dan kota | US-07 | expect_visible [data-testid=section-testimoni] → expect_count [data-testid=feature-item] → expect_text → expect_text → expect_text |
| TC-08 | Bagian Kontak menampilkan alamat, email, telepon, jam buka, dan placeholder peta | US-08 | expect_visible [data-testid=section-contact] → expect_text → expect_text → expect_text → expect_text |
| STD-01 | Halaman terbuka tanpa error JavaScript, hero tampil | - | expect_visible [data-testid=hero] → expect_count h1 = 1 |
| STD-02 | Form menolak data kosong | - | click [data-testid=submit-contact] → expect_visible [data-testid=error-name] → expect_hidden [data-testid=form-success] |
| STD-03 | Form menolak email tidak valid | - | fill [data-testid=input-name] = Budi Santoso → fill [data-testid=input-email] = budi@ → fill [data-testid=input-message] = Halo, saya ingin bertanya tentang layanan Anda. → click [data-testid=submit-contact] → expect_visible [data-testid=error-email] → expect_hidden [data-testid=form-success] |
| STD-04 | Form valid terkirim ke API dan pesan sukses tampil | - | fill [data-testid=input-name] = Budi Santoso → fill [data-testid=input-email] = budi@contoh.com → fill [data-testid=input-phone] = 081234567890 → fill [data-testid=input-message] = Halo, saya ingin bertanya tentang layanan Anda. → click [data-testid=submit-contact] → wait = 900 → expect_visible [data-testid=form-success] |
| STD-05 | FAQ bisa dibuka | - | expect_hidden [data-testid=faq-answer] → click [data-testid=faq-question] → expect_visible [data-testid=faq-answer] → expect_attr [data-testid=faq-question] = true |
| STD-06 | Tampilan HP 375px tanpa scroll ke samping | - | no_overflow |
| STD-07 | Menu HP bisa dibuka | - | click [data-testid=nav-toggle] → expect_attr [data-testid=nav-toggle] = true → expect_visible [data-testid=main-nav] a |
| API-01 | API POST /api/contact-messages: respon 201 sesuai spesifikasi | - | api /api/contact-messages |
| API-01N | API POST /api/contact-messages: data kosong ditolak (422) | - | api /api/contact-messages |
| API-02 | API POST /api/test-drive-bookings: respon 201 sesuai spesifikasi | - | api /api/test-drive-bookings |
| API-02N | API POST /api/test-drive-bookings: data kosong ditolak (422) | - | api /api/test-drive-bookings |
| API-03 | API GET /api/cars: respon 200 sesuai spesifikasi | - | api /api/cars |
| API-04 | API GET /api/testimonials: respon 200 sesuai spesifikasi | - | api /api/testimonials |
| API-05 | API GET /api/admin/test-drive-bookings: respon 200 sesuai spesifikasi | - | api /api/admin/test-drive-bookings |

| STD-08..10 | Cek struktur: SEO dasar, alt gambar, link navigasi | - | analisis HTML |

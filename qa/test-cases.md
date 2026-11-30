<!-- Test-Cases v1 · ditulis oleh tim OPC -->
# Test Cases v1

Status: **Draft** · Penulis: Yoga (QA)

## Test case (21)

Disusun oleh **Jr QA Yoga** dari user story dan DoD, ditambah checklist standar QA (form, FAQ, HP, SEO, aksesibilitas) dan uji API terhadap mock sesuai API-Spec.

| ID | Kasus | Story | Langkah |
|---|---|---|---|
| TC-01 | Hero menampilkan nama dan tagline Leonard Coffee Shop | US-01 | expect_visible [data-testid=hero] → expect_text → expect_text |
| TC-02 | Menu menampilkan 4 kopi dengan nama dan harga sesuai PRD | US-02 | expect_visible [data-testid=section-menu] → expect_count [data-testid=section-menu] [data-testid=feature-item] → expect_text → expect_text → expect_text → expect_text → expect_text → expect_text |
| TC-03 | Lokasi menampilkan alamat dan jam buka yang benar | US-04 | expect_visible [data-testid=section-lokasi] → expect_text → expect_text → expect_visible [data-testid=map-link] |
| TC-04 | Tautan peta membuka lokasi Leonard Coffee Shop di tab baru | US-05 | expect_visible [data-testid=map-link] → expect_attr [data-testid=map-link] = https://www.google.com/maps/search/?api=1&query=Leonard+Coffee+Shop+Jakarta+Utara → expect_attr [data-testid=map-link] = _blank |
| TC-05 | Tombol WhatsApp di hero mengarah ke nomor yang benar | US-06 | expect_visible [data-testid=hero-whatsapp] → expect_text → expect_attr [data-testid=hero-whatsapp] = https://wa.me/6281234567890 → expect_attr [data-testid=hero-whatsapp] = _blank |
| TC-06 | CTA Hubungi Kami di hero menuju bagian kontak | US-06 | expect_visible [data-testid=hero-cta] → expect_text → expect_attr [data-testid=hero-cta] = #contact → click [data-testid=hero-cta] → expect_visible [data-testid=section-contact] |
| TC-07 | Bagian kontak menampilkan WhatsApp, email, dan alamat yang benar | US-07 | expect_visible [data-testid=section-kontak] → expect_text → expect_text → expect_text |
| STD-01 | Halaman terbuka tanpa error JavaScript, hero tampil | - | expect_visible [data-testid=hero] → expect_count h1 = 1 |
| STD-02 | Form menolak data kosong | - | click [data-testid=submit-contact] → expect_visible [data-testid=error-name] → expect_hidden [data-testid=form-success] |
| STD-03 | Form menolak email tidak valid | - | fill [data-testid=input-name] = Budi Santoso → fill [data-testid=input-email] = budi@ → fill [data-testid=input-message] = Halo, saya ingin bertanya tentang layanan Anda. → click [data-testid=submit-contact] → expect_visible [data-testid=error-email] → expect_hidden [data-testid=form-success] |
| STD-04 | Form valid terkirim ke API dan pesan sukses tampil | - | fill [data-testid=input-name] = Budi Santoso → fill [data-testid=input-email] = budi@contoh.com → fill [data-testid=input-phone] = 081234567890 → fill [data-testid=input-message] = Halo, saya ingin bertanya tentang layanan Anda. → click [data-testid=submit-contact] → wait = 900 → expect_visible [data-testid=form-success] |
| STD-05 | FAQ bisa dibuka | - | expect_hidden [data-testid=faq-answer] → click [data-testid=faq-question] → expect_visible [data-testid=faq-answer] → expect_attr [data-testid=faq-question] = true |
| STD-06 | Tampilan HP 375px tanpa scroll ke samping | - | no_overflow |
| STD-07 | Menu HP bisa dibuka | - | click [data-testid=nav-toggle] → expect_attr [data-testid=nav-toggle] = true → expect_visible [data-testid=main-nav] a |
| API-01 | API POST /api/contact-messages: respon 201 sesuai spesifikasi | - | api /api/contact-messages |
| API-01N | API POST /api/contact-messages: data kosong ditolak (422) | - | api /api/contact-messages |
| API-02 | API GET /api/menu-items: respon 200 sesuai spesifikasi | - | api /api/menu-items |
| API-03 | API POST /api/newsletter-subscriptions: respon 201 sesuai spesifikasi | - | api /api/newsletter-subscriptions |
| API-03N | API POST /api/newsletter-subscriptions: data kosong ditolak (422) | - | api /api/newsletter-subscriptions |
| API-04 | API GET /api/admin/contact-messages: respon 200 sesuai spesifikasi | - | api /api/admin/contact-messages |
| API-05 | API PATCH /api/admin/contact-messages/:id: respon 200 sesuai spesifikasi | - | api /api/admin/contact-messages/1 |

| STD-08..10 | Cek struktur: SEO dasar, alt gambar, link navigasi | - | analisis HTML |

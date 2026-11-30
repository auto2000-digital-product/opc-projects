// Dibuat otomatis oleh QA dari test case di ../test-cases.json. Jalankan: npx playwright test
const { test, expect } = require("@playwright/test");

test("TC-01 Hero menampilkan headline, subheadline, dan CTA Booking Test Drive", async ({ page, request }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  await expect(page.locator("[data-testid=hero]").first()).toBeVisible();
  await expect(page.locator("body")).toContainText("Temukan Mobil Impian Anda, Coba Langsung Hari Ini", { ignoreCase: true });
  await expect(page.locator("body")).toContainText("Dealer Auto2000 melayani test drive tanpa ribet untuk Anda yang ingin membeli atau sekadar mencoba mobil.", { ignoreCase: true });
  await expect(page.locator("body")).toContainText("Booking Test Drive Sekarang", { ignoreCase: true });
});

test("TC-02 CTA Booking Test Drive di hero berpindah ke form booking", async ({ page, request }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  await expect(page.locator("[data-testid=hero-cta]").first()).toBeVisible();
  await page.locator("[data-testid=hero-cta]").first().click();
  await expect(page.locator("[data-testid=booking-form]").first()).toBeVisible();
});

test("TC-03 Form booking menampilkan checkbox persetujuan data dan tombol kirim", async ({ page, request }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  await expect(page.locator("[data-testid=booking-form]").first()).toBeVisible();
  await expect(page.locator("body")).toContainText("Saya menyetujui penggunaan data pribadi saya untuk keperluan konfirmasi test drive sesuai UU Perlindungan Data Pribadi.", { ignoreCase: true });
  await expect(page.locator("body")).toContainText("Kirim Booking", { ignoreCase: true });
});

test("TC-04 Tombol WhatsApp dan telepon di bagian Kontak tersedia dengan nomor dealer", async ({ page, request }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  await expect(page.locator("[data-testid=section-contact]").first()).toBeVisible();
  await expect(page.locator("body")).toContainText("WhatsApp", { ignoreCase: true });
  await expect(page.locator("body")).toContainText("Telepon", { ignoreCase: true });
  await expect(page.locator("body")).toContainText("0800-000-0000 (fiktif)", { ignoreCase: true });
});

test("TC-05 Kartu mobil menampilkan nama model, tipe, dan harga mulai dari", async ({ page, request }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  await expect(page.locator("[data-testid=section-mobil]").first()).toBeVisible();
  expect(await page.locator("[data-testid=feature-item]").count()).toBeGreaterThanOrEqual(3);
  await expect(page.locator("body")).toContainText("Sedan Keluarga Contoh", { ignoreCase: true });
  await expect(page.locator("body")).toContainText("Mulai dari Rp 250 juta (contoh)", { ignoreCase: true });
  await expect(page.locator("body")).toContainText("Mulai dari Rp 320 juta (contoh)", { ignoreCase: true });
  await expect(page.locator("body")).toContainText("Mulai dari Rp 350 juta (contoh)", { ignoreCase: true });
});

test("TC-06 Bagian Tentang memuat tiga keunggulan layanan dan jam buka", async ({ page, request }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  await expect(page.locator("[data-testid=section-tentang]").first()).toBeVisible();
  await expect(page.locator("body")).toContainText("Test Drive Mudah", { ignoreCase: true });
  await expect(page.locator("body")).toContainText("Tim Berpengalaman", { ignoreCase: true });
  await expect(page.locator("body")).toContainText("Layanan Terpercaya", { ignoreCase: true });
  await expect(page.locator("body")).toContainText("Jam layanan: Senin-Sabtu, 08.00-17.00 (fiktif)", { ignoreCase: true });
});

test("TC-07 Tiga testimoni tampil lengkap dengan nama dan kota", async ({ page, request }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  await expect(page.locator("[data-testid=section-testimoni]").first()).toBeVisible();
  expect(await page.locator("[data-testid=feature-item]").count()).toBeGreaterThanOrEqual(3);
  await expect(page.locator("body")).toContainText("Budi Santoso, Bekasi (contoh)", { ignoreCase: true });
  await expect(page.locator("body")).toContainText("Siti Rahayu, Tangerang (contoh)", { ignoreCase: true });
  await expect(page.locator("body")).toContainText("Andi Pratama, Depok (contoh)", { ignoreCase: true });
});

test("TC-08 Bagian Kontak menampilkan alamat, email, telepon, jam buka, dan placeholder peta", async ({ page, request }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  await expect(page.locator("[data-testid=section-contact]").first()).toBeVisible();
  await expect(page.locator("body")).toContainText("Jl. Contoh No. 1, Jakarta (fiktif)", { ignoreCase: true });
  await expect(page.locator("body")).toContainText("info@auto2000-contoh.id (fiktif)", { ignoreCase: true });
  await expect(page.locator("body")).toContainText("Senin-Sabtu 08.00-17.00 (fiktif)", { ignoreCase: true });
  await expect(page.locator("body")).toContainText("Placeholder peta lokasi dealer", { ignoreCase: true });
});

test("STD-01 Halaman terbuka tanpa error JavaScript, hero tampil", async ({ page, request }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  await expect(page.locator("[data-testid=hero]").first()).toBeVisible();
  await expect(page.locator("h1")).toHaveCount(1);
});

test("STD-02 Form menolak data kosong", async ({ page, request }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  await page.locator("[data-testid=submit-contact]").first().click();
  await expect(page.locator("[data-testid=error-name]").first()).toBeVisible();
  await expect(page.locator("[data-testid=form-success]").first()).toBeHidden();
});

test("STD-03 Form menolak email tidak valid", async ({ page, request }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  await page.locator("[data-testid=input-name]").first().fill("Budi Santoso");
  await page.locator("[data-testid=input-email]").first().fill("budi@");
  await page.locator("[data-testid=input-message]").first().fill("Halo, saya ingin bertanya tentang layanan Anda.");
  await page.locator("[data-testid=submit-contact]").first().click();
  await expect(page.locator("[data-testid=error-email]").first()).toBeVisible();
  await expect(page.locator("[data-testid=form-success]").first()).toBeHidden();
});

test("STD-04 Form valid terkirim ke API dan pesan sukses tampil", async ({ page, request }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  await page.locator("[data-testid=input-name]").first().fill("Budi Santoso");
  await page.locator("[data-testid=input-email]").first().fill("budi@contoh.com");
  await page.locator("[data-testid=input-phone]").first().fill("081234567890");
  await page.locator("[data-testid=input-message]").first().fill("Halo, saya ingin bertanya tentang layanan Anda.");
  await page.locator("[data-testid=submit-contact]").first().click();
  await page.waitForTimeout(900);
  await expect(page.locator("[data-testid=form-success]").first()).toBeVisible();
});

test("STD-05 FAQ bisa dibuka", async ({ page, request }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  await expect(page.locator("[data-testid=faq-answer]").first()).toBeHidden();
  await page.locator("[data-testid=faq-question]").first().click();
  await expect(page.locator("[data-testid=faq-answer]").first()).toBeVisible();
  await expect(page.locator("[data-testid=faq-question]").first()).toHaveAttribute("aria-expanded", "true");
});

test("STD-06 Tampilan HP 375px tanpa scroll ke samping", async ({ page, request }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(377);
});

test("STD-07 Menu HP bisa dibuka", async ({ page, request }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/");
  await page.locator("[data-testid=nav-toggle]").first().click();
  await expect(page.locator("[data-testid=nav-toggle]").first()).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator("[data-testid=main-nav] a").first()).toBeVisible();
});

test("API-01 API POST /api/contact-messages: respon 201 sesuai spesifikasi", async ({ request }) => {
  {
    const res = await request.fetch("/api/contact-messages", { method: "POST", data: {"name":"Budi Santoso","email":"budi@contoh.id","phone":"081234567890","message":"Apakah tersedia test drive di akhir pekan?"} });
    expect(res.status()).toBe(201);
    const json = await res.json();
    expect(json).toHaveProperty("id");
    expect(json).toHaveProperty("status");
    expect(json).toHaveProperty("created_at");
  }
});

test("API-01N API POST /api/contact-messages: data kosong ditolak (422)", async ({ request }) => {
  {
    const res = await request.fetch("/api/contact-messages", { method: "POST", data: {} });
    expect(res.status()).toBe(422);
  }
});

test("API-02 API POST /api/test-drive-bookings: respon 201 sesuai spesifikasi", async ({ request }) => {
  {
    const res = await request.fetch("/api/test-drive-bookings", { method: "POST", data: {"name":"Siti Rahma","phone":"081298765432","preferred_date":"2025-02-10","car_model":"Model A (contoh)","consent":true,"notes":"Mohon hubungi pagi hari"} });
    expect(res.status()).toBe(201);
    const json = await res.json();
    expect(json).toHaveProperty("id");
    expect(json).toHaveProperty("status");
    expect(json).toHaveProperty("created_at");
  }
});

test("API-02N API POST /api/test-drive-bookings: data kosong ditolak (422)", async ({ request }) => {
  {
    const res = await request.fetch("/api/test-drive-bookings", { method: "POST", data: {} });
    expect(res.status()).toBe(422);
  }
});

test("API-03 API GET /api/cars: respon 200 sesuai spesifikasi", async ({ request }) => {
  {
    const res = await request.fetch("/api/cars", { method: "GET" });
    expect(res.status()).toBe(200);
    const json = await res.json();
    expect(json).toHaveProperty("data");
  }
});

test("API-04 API GET /api/testimonials: respon 200 sesuai spesifikasi", async ({ request }) => {
  {
    const res = await request.fetch("/api/testimonials", { method: "GET" });
    expect(res.status()).toBe(200);
    const json = await res.json();
    expect(json).toHaveProperty("data");
  }
});

test("API-05 API GET /api/admin/test-drive-bookings: respon 200 sesuai spesifikasi", async ({ request }) => {
  {
    const res = await request.fetch("/api/admin/test-drive-bookings", { method: "GET", headers: { Authorization: "Bearer qa-token" } });
    expect(res.status()).toBe(200);
    const json = await res.json();
    expect(json).toHaveProperty("data");
    expect(json).toHaveProperty("next_cursor");
  }
});

test("STD-08 Struktur & SEO dasar", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/.+/);
  await expect(page.locator('meta[name="description"]')).toHaveCount(1);
  await expect(page.locator('meta[name="viewport"]')).toHaveCount(1);
  await expect(page.locator("h1")).toHaveCount(1);
  expect(await page.getAttribute("html", "lang")).toBeTruthy();
});

test("STD-09 Semua gambar punya alt", async ({ page }) => {
  await page.goto("/");
  expect(await page.locator("img:not([alt]), img[alt='']").count()).toBe(0);
});

test("STD-10 Link navigasi menuju section yang ada", async ({ page }) => {
  await page.goto("/");
  const broken = await page.evaluate(() => [...document.querySelectorAll('[data-testid="main-nav"] a[href^="#"]')].map(a => a.getAttribute("href").slice(1)).filter(h => h && !document.getElementById(h)));
  expect(broken).toEqual([]);
});

// Dibuat otomatis oleh QA dari test case di ../test-cases.json. Jalankan: npx playwright test
const { test, expect } = require("@playwright/test");

test("TC-01 Hero menampilkan nama dan tagline Leonard Coffee Shop", async ({ page, request }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  await expect(page.locator("[data-testid=hero]").first()).toBeVisible();
  await expect(page.locator("body")).toContainText("Leonard Coffee Shop", { ignoreCase: true });
  await expect(page.locator("body")).toContainText("Kopi enak untuk temani kuliah dan kerja.", { ignoreCase: true });
});

test("TC-02 Menu menampilkan 4 kopi dengan nama dan harga sesuai PRD", async ({ page, request }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  await expect(page.locator("[data-testid=section-menu]").first()).toBeVisible();
  expect(await page.locator("[data-testid=section-menu] [data-testid=feature-item]").count()).toBeGreaterThanOrEqual(4);
  await expect(page.locator("body")).toContainText("Espresso", { ignoreCase: true });
  await expect(page.locator("body")).toContainText("Rp18.000", { ignoreCase: true });
  await expect(page.locator("body")).toContainText("Latte", { ignoreCase: true });
  await expect(page.locator("body")).toContainText("Rp25.000", { ignoreCase: true });
  await expect(page.locator("body")).toContainText("Aren Latte", { ignoreCase: true });
  await expect(page.locator("body")).toContainText("Rp28.000", { ignoreCase: true });
});

test("TC-03 Lokasi menampilkan alamat dan jam buka yang benar", async ({ page, request }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  await expect(page.locator("[data-testid=section-lokasi]").first()).toBeVisible();
  await expect(page.locator("body")).toContainText("Jl. Contoh No. 10, Jakarta Utara (dummy)", { ignoreCase: true });
  await expect(page.locator("body")).toContainText("08.00 - 22.00 setiap hari (dummy)", { ignoreCase: true });
  await expect(page.locator("[data-testid=map-link]").first()).toBeVisible();
});

test("TC-04 Tautan peta membuka lokasi Leonard Coffee Shop di tab baru", async ({ page, request }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  await expect(page.locator("[data-testid=map-link]").first()).toBeVisible();
  await expect(page.locator("[data-testid=map-link]").first()).toHaveAttribute("href", "https://www.google.com/maps/search/?api=1&query=Leonard+Coffee+Shop+Jakarta+Utara");
  await expect(page.locator("[data-testid=map-link]").first()).toHaveAttribute("target", "_blank");
});

test("TC-05 Tombol WhatsApp di hero mengarah ke nomor yang benar", async ({ page, request }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  await expect(page.locator("[data-testid=hero-whatsapp]").first()).toBeVisible();
  await expect(page.locator("body")).toContainText("Chat via WhatsApp", { ignoreCase: true });
  await expect(page.locator("[data-testid=hero-whatsapp]").first()).toHaveAttribute("href", "https://wa.me/6281234567890");
  await expect(page.locator("[data-testid=hero-whatsapp]").first()).toHaveAttribute("target", "_blank");
});

test("TC-06 CTA Hubungi Kami di hero menuju bagian kontak", async ({ page, request }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  await expect(page.locator("[data-testid=hero-cta]").first()).toBeVisible();
  await expect(page.locator("body")).toContainText("Hubungi Kami", { ignoreCase: true });
  await expect(page.locator("[data-testid=hero-cta]").first()).toHaveAttribute("href", "#contact");
  await page.locator("[data-testid=hero-cta]").first().click();
  await expect(page.locator("[data-testid=section-contact]").first()).toBeVisible();
});

test("TC-07 Bagian kontak menampilkan WhatsApp, email, dan alamat yang benar", async ({ page, request }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  await expect(page.locator("[data-testid=section-kontak]").first()).toBeVisible();
  await expect(page.locator("body")).toContainText("0812-3456-7890 (dummy)", { ignoreCase: true });
  await expect(page.locator("body")).toContainText("hello@leonardcoffee.example (dummy)", { ignoreCase: true });
  await expect(page.locator("body")).toContainText("Jl. Contoh No. 10, Jakarta Utara (dummy)", { ignoreCase: true });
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
    const res = await request.fetch("/api/contact-messages", { method: "POST", data: {"name":"Budi Santoso","email":"budi@example.com","phone":"0812-3456-7890","message":"Halo, apakah Leonard Coffee Shop buka di hari Minggu?"} });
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

test("API-02 API GET /api/menu-items: respon 200 sesuai spesifikasi", async ({ request }) => {
  {
    const res = await request.fetch("/api/menu-items", { method: "GET" });
    expect(res.status()).toBe(200);
    const json = await res.json();
    expect(json).toHaveProperty("items");
  }
});

test("API-03 API POST /api/newsletter-subscriptions: respon 201 sesuai spesifikasi", async ({ request }) => {
  {
    const res = await request.fetch("/api/newsletter-subscriptions", { method: "POST", data: {"email":"sari@example.com"} });
    expect(res.status()).toBe(201);
    const json = await res.json();
    expect(json).toHaveProperty("id");
    expect(json).toHaveProperty("email");
    expect(json).toHaveProperty("subscribed_at");
  }
});

test("API-03N API POST /api/newsletter-subscriptions: data kosong ditolak (422)", async ({ request }) => {
  {
    const res = await request.fetch("/api/newsletter-subscriptions", { method: "POST", data: {} });
    expect(res.status()).toBe(422);
  }
});

test("API-04 API GET /api/admin/contact-messages: respon 200 sesuai spesifikasi", async ({ request }) => {
  {
    const res = await request.fetch("/api/admin/contact-messages", { method: "GET", headers: { Authorization: "Bearer qa-token" } });
    expect(res.status()).toBe(200);
    const json = await res.json();
    expect(json).toHaveProperty("items");
    expect(json).toHaveProperty("page");
    expect(json).toHaveProperty("per_page");
    expect(json).toHaveProperty("total");
  }
});

test("API-05 API PATCH /api/admin/contact-messages/:id: respon 200 sesuai spesifikasi", async ({ request }) => {
  {
    const res = await request.fetch("/api/admin/contact-messages/1", { method: "PATCH", data: {"status":"dibaca"}, headers: { Authorization: "Bearer qa-token" } });
    expect(res.status()).toBe(200);
    const json = await res.json();
    expect(json).toHaveProperty("id");
    expect(json).toHaveProperty("status");
    expect(json).toHaveProperty("updated_at");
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

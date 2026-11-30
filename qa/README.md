# QA

- `test-cases.md` / `test-cases.json`: test case dari user story + checklist standar QA
- `tests/e2e.spec.js`: test Playwright, dibuat otomatis dari test case
- `bug-logs/`: bug per putaran uji
- `test-report.md` / `test-report.html`: laporan uji terakhir dari artifact (uji di browser tersembunyi + mock API)

## Menjalankan test ke server asli

1. Jalankan backend dulu (lihat `../backend/README.md`), dengan `ADMIN_TOKEN=qa-token` di `.env` supaya test endpoint admin lolos.
2. Lalu:

```bash
cd qa
npm install
npx playwright install chromium
BASE_URL=http://localhost:3000 npx playwright test
```

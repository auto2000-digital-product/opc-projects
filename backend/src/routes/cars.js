const express = require("express");
const router = express.Router();
const db = require("../db");
// eslint-disable-next-line no-unused-vars
const { requireAdmin } = require("../middleware/auth");

// GET /api/cars - daftar model mobil aktif untuk landing page (US-05)
// Publik, tanpa autentikasi.
router.get("/api/cars", async (req, res, next) => {
  try {
    const result = await db.query(
      `SELECT id, name, type, price_from, image_url, image_alt
         FROM cars
        WHERE is_active = $1
        ORDER BY sort_order ASC, id ASC`,
      [true]
    );

    // BIGINT dikembalikan pg sebagai string; konversi ke number sesuai kontrak API.
    const data = result.rows.map((row) => ({
      id: row.id,
      name: row.name,
      type: row.type,
      price_from: Number(row.price_from),
      image_url: row.image_url,
      image_alt: row.image_alt,
    }));

    return res.status(200).json({ data });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
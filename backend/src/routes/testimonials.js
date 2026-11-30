const express = require("express");
const router = express.Router();
const db = require("../db");
const { requireAdmin } = require("../middleware/auth"); // disiapkan sesuai aturan; endpoint publik ini tidak memakainya (auth: none)

// GET daftar testimoni yang sudah dipublikasikan (maks 3) - US-07
router.get("/api/testimonials", async (req, res, next) => {
  try {
    const result = await db.query(
      `SELECT id, customer_name, city, quote
         FROM testimonials
        WHERE is_published = $1
        ORDER BY sort_order ASC, id ASC
        LIMIT $2`,
      [true, 3]
    );

    return res.status(200).json({ data: result.rows });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
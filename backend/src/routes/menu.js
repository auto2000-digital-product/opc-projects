const express = require("express");
const router = express.Router();
const db = require("../db");
// requireAdmin tidak dipakai di endpoint publik ini (auth: none)
const { requireAdmin } = require("../middleware/auth"); // eslint-disable-line no-unused-vars

// GET /api/menu-items - daftar menu kopi aktif (US-02)
router.get("/api/menu-items", async (req, res, next) => {
  try {
    const result = await db.query(
      `SELECT id, name, description, price_idr, image_url
         FROM menu_items
        WHERE is_active = $1
        ORDER BY sort_order ASC, id ASC`,
      [true]
    );

    return res.status(200).json({ items: result.rows });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
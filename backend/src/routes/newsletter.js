const express = require("express");
const router = express.Router();
const db = require("../db");

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

router.post("/api/newsletter-subscriptions", async (req, res, next) => {
  try {
    const raw = req.body ? req.body.email : undefined;
    const email = typeof raw === "string" ? raw.trim().toLowerCase() : "";

    const fields = [];
    if (!email || email.length > 255 || !EMAIL_RE.test(email)) {
      fields.push({ field: "email", message: "Format email tidak valid" });
    }

    if (fields.length > 0) {
      return res.status(422).json({ error: "validation_error", fields });
    }

    // Email yang sudah terdaftar tidak dibuat ulang: baris lama dikembalikan apa adanya.
    const result = await db.query(
      `INSERT INTO newsletter_subscribers (email)
       VALUES ($1)
       ON CONFLICT (email) DO UPDATE SET email = EXCLUDED.email
       RETURNING id, email, subscribed_at`,
      [email]
    );

    return res.status(201).json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
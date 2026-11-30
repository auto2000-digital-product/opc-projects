const express = require("express");
const router = express.Router();
const db = require("../db");
const { requireAdmin } = require("../middleware/auth"); // disiapkan sesuai aturan; endpoint ini publik (auth: none)

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^(08[0-9]{8,11}|\+62[0-9]{8,12})$/;

function toTrimmedString(value) {
  return typeof value === "string" ? value.trim() : "";
}

router.post("/api/contact-messages", async (req, res, next) => {
  try {
    const body = req.body || {};
    const name = toTrimmedString(body.name);
    const email = toTrimmedString(body.email);
    const phone = toTrimmedString(body.phone);
    const message = toTrimmedString(body.message);

    const fields = {};

    if (!name) {
      fields.name = "Nama wajib diisi";
    } else if (name.length > 100) {
      fields.name = "Nama maksimal 100 karakter";
    }

    if (!email) {
      fields.email = "Email wajib diisi";
    } else if (email.length > 255 || !EMAIL_RE.test(email)) {
      fields.email = "Format email tidak valid";
    }

    if (phone && !PHONE_RE.test(phone)) {
      fields.phone = "Format nomor telepon tidak valid (diawali 08 atau +62)";
    }

    if (!message) {
      fields.message = "Pesan wajib diisi";
    }

    if (Object.keys(fields).length > 0) {
      return res.status(422).json({ error: "validation_error", fields });
    }

    const result = await db.query(
      `INSERT INTO contact_messages (name, email, phone, message)
       VALUES ($1, $2, $3, $4)
       RETURNING
         id,
         status,
         to_char(created_at AT TIME ZONE 'Asia/Jakarta',
                 'YYYY-MM-DD"T"HH24:MI:SS"+07:00"') AS created_at`,
      [name, email, phone || null, message]
    );

    const row = result.rows[0];

    return res.status(201).json({
      id: row.id,
      status: row.status,
      created_at: row.created_at,
    });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
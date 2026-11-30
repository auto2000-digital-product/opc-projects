const express = require("express");
const router = express.Router();
const db = require("../db");
// Endpoint ini publik (auth: none), requireAdmin tidak dipakai di sini
const { requireAdmin } = require("../middleware/auth"); // eslint-disable-line no-unused-vars

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[0-9+\- ]+$/;

function toStr(v) {
  return v === undefined || v === null ? "" : String(v).trim();
}

function validate(body) {
  const fields = {};
  const name = toStr(body.name);
  const email = toStr(body.email);
  const phone = toStr(body.phone);
  const message = toStr(body.message);

  if (!name) {
    fields.name = "Nama wajib diisi";
  } else if (name.length < 2 || name.length > 100) {
    fields.name = "Nama harus 2-100 karakter";
  }

  if (!email) {
    fields.email = "Email wajib diisi";
  } else if (email.length > 255 || !EMAIL_RE.test(email)) {
    fields.email = "Format email tidak valid";
  }

  if (phone && (phone.length > 20 || !PHONE_RE.test(phone))) {
    fields.phone = "Telepon hanya boleh angka, spasi, +, - (maks 20 karakter)";
  }

  if (!message) {
    fields.message = "Pesan wajib diisi";
  } else if (message.length < 10 || message.length > 1000) {
    fields.message = "Pesan harus 10-1000 karakter";
  }

  return {
    fields,
    values: { name, email, phone: phone || null, message },
  };
}

router.post("/api/contact-messages", async (req, res, next) => {
  try {
    const { fields, values } = validate(req.body || {});

    if (Object.keys(fields).length > 0) {
      return res.status(422).json({ error: "validation_error", fields });
    }

    const { rows } = await db.query(
      `INSERT INTO contact_messages (name, email, phone, message)
       VALUES ($1, $2, $3, $4)
       RETURNING id, status, created_at`,
      [values.name, values.email, values.phone, values.message]
    );

    return res.status(201).json(rows[0]);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
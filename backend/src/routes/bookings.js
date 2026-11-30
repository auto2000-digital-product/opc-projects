const express = require("express");
const router = express.Router();
const db = require("../db");
const { requireAdmin } = require("../middleware/auth");

const PHONE_RE = /^(08[0-9]{8,11}|\+62[0-9]{8,12})$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function todayJakarta() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

function isRealDate(s) {
  if (!DATE_RE.test(s)) return false;
  const d = new Date(s + "T00:00:00Z");
  return !isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
}

const str = (v) => (typeof v === "string" ? v.trim() : "");

router.post("/api/test-drive-bookings", async (req, res, next) => {
  try {
    const body = req.body || {};
    const name = str(body.name);
    const phone = str(body.phone);
    const preferredDate = str(body.preferred_date);
    const carModel = str(body.car_model);
    const notes = body.notes == null ? null : str(body.notes) || null;
    const fields = {};

    if (!name) fields.name = "Nama wajib diisi";
    else if (name.length > 100) fields.name = "Nama maksimal 100 karakter";

    if (!phone) fields.phone = "Nomor telepon wajib diisi";
    else if (!PHONE_RE.test(phone))
      fields.phone = "Format nomor tidak valid (08xxxxxxxx atau +62xxxxxxxx)";

    if (!preferredDate) fields.preferred_date = "Tanggal wajib diisi";
    else if (!isRealDate(preferredDate))
      fields.preferred_date = "Format tanggal harus YYYY-MM-DD";
    else if (preferredDate < todayJakarta())
      fields.preferred_date = "Tanggal tidak boleh sebelum hari ini";

    if (!carModel) fields.car_model = "Model mobil wajib diisi";
    else if (carModel.length > 100)
      fields.car_model = "Model mobil maksimal 100 karakter";

    if (body.consent !== true)
      fields.consent = "Persetujuan data wajib dicentang";

    if (body.notes != null && typeof body.notes !== "string")
      fields.notes = "Catatan harus berupa teks";
    else if (notes && notes.length > 1000)
      fields.notes = "Catatan maksimal 1000 karakter";

    if (Object.keys(fields).length > 0) {
      return res.status(422).json({ error: "validation_error", fields });
    }

    const { rows } = await db.query(
      `INSERT INTO test_drive_bookings
         (name, phone, preferred_date, car_model, notes, consent_given)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, status,
         to_char(created_at AT TIME ZONE 'Asia/Jakarta', 'YYYY-MM-DD"T"HH24:MI:SS') AS created_at_local`,
      [name, phone, preferredDate, carModel, notes, true]
    );

    const row = rows[0];
    return res.status(201).json({
      id: row.id,
      status: row.status,
      created_at: row.created_at_local + "+07:00",
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
const express = require("express");
const router = express.Router();
const db = require("../db");
const { requireAdmin } = require("../middleware/auth");

const STATUS_VALUES = ["baru", "dibaca", "dibalas"];
const STATUS_MESSAGE = "Status harus baru, dibaca, atau dibalas";

// GET /api/admin/contact-messages?page=1&per_page=20&status=baru
router.get("/api/admin/contact-messages", requireAdmin, async (req, res, next) => {
  try {
    const fields = {};

    const page = req.query.page === undefined ? 1 : Number(req.query.page);
    if (!Number.isInteger(page) || page < 1) {
      fields.page = "page harus bilangan bulat >= 1";
    }

    const perPage = req.query.per_page === undefined ? 20 : Number(req.query.per_page);
    if (!Number.isInteger(perPage) || perPage < 1 || perPage > 100) {
      fields.per_page = "per_page harus bilangan bulat 1-100";
    }

    const status = req.query.status;
    if (status !== undefined && !STATUS_VALUES.includes(status)) {
      fields.status = STATUS_MESSAGE;
    }

    if (Object.keys(fields).length > 0) {
      return res.status(422).json({ error: "validation_error", fields });
    }

    const filterParams = [];
    let where = "";
    if (status !== undefined) {
      filterParams.push(status);
      where = "WHERE status = $1";
    }

    const countResult = await db.query(
      `SELECT COUNT(*)::int AS total FROM contact_messages ${where}`,
      filterParams
    );
    const total = countResult.rows[0].total;

    const listParams = [...filterParams, perPage, (page - 1) * perPage];
    const limitIdx = listParams.length - 1;
    const offsetIdx = listParams.length;

    const itemsResult = await db.query(
      `SELECT id, name, email, phone, message, status, created_at
         FROM contact_messages
         ${where}
        ORDER BY created_at DESC, id DESC
        LIMIT $${limitIdx} OFFSET $${offsetIdx}`,
      listParams
    );

    return res.status(200).json({
      items: itemsResult.rows,
      page,
      per_page: perPage,
      total,
    });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/admin/contact-messages/:id
router.patch("/api/admin/contact-messages/:id", requireAdmin, async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const { status } = req.body || {};

    if (!STATUS_VALUES.includes(status)) {
      return res.status(422).json({
        error: "validation_error",
        fields: { status: STATUS_MESSAGE },
      });
    }

    if (!Number.isInteger(id) || id < 1) {
      return res.status(404).json({ error: "not_found" });
    }

    const result = await db.query(
      `UPDATE contact_messages
          SET status = $1, updated_at = NOW()
        WHERE id = $2
        RETURNING id, status, updated_at`,
      [status, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "not_found" });
    }

    return res.status(200).json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
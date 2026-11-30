// Admin endpoints need: Authorization: Bearer <ADMIN_TOKEN>
function requireAdmin(req, res, next) {
  const h = req.get("Authorization") || "";
  const token = h.startsWith("Bearer ") ? h.slice(7) : "";
  if (!token || token !== process.env.ADMIN_TOKEN) {
    return res.status(401).json({ error: "unauthorized" });
  }
  next();
}

module.exports = { requireAdmin };

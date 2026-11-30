require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const app = express();
app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN || "*" }));
app.use(express.json({ limit: "100kb" }));

app.get("/api/health", (req, res) => res.json({ ok: true }));
// In the project repo the website lives in ../frontend: serve it so the contact form reaches this API.
app.use(express.static(require("path").join(__dirname, "..", "..", "frontend")));
app.use(require("./routes/contact"));
app.use(require("./routes/bookings"));
app.use(require("./routes/cars"));
app.use(require("./routes/testimonials"));

app.use((req, res) => res.status(404).json({ error: "not_found" }));
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "server_error" });
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log("API listening on " + port));

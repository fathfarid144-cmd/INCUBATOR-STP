require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

// ── Middlewares ─────────────────────────────────────────────────────────────
app.use(cors({
  origin: [
    "https://incubator.solotechnopark.id",
    "http://localhost:5173",
  ],
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ── Routes ──────────────────────────────────────────────────────────────────
app.use("/api/auth",               require("./routes/auth.route"));
app.use("/api/articles",           require("./routes/article.route"));
app.use("/api/events",             require("./routes/event.route"));
app.use("/api/mentors",            require("./routes/mentor.route"));
app.use("/api/teams",              require("./routes/team.route"));
app.use("/api/partners",           require("./routes/partner.route"));
app.use("/api/tenants",            require("./routes/tenant.route"));
app.use("/api/products",           require("./routes/product.route"));
app.use("/api/product-categories", require("./routes/productCategory.route"));
app.use("/api/tenant-categories",  require("./routes/tenantCategory.route"));
app.use("/api/community",          require("./routes/community.route"));
app.use("/api/users",              require("./routes/user.route"));
app.use("/api/stats",              require("./routes/stats.route"));
app.use("/api/programs",           require("./routes/program.route"));

// ── 404 Handler ─────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// ── Global Error Handler ────────────────────────────────────────────────────
app.use((err, req, res, next) => {
  if (err.code === "LIMIT_FILE_SIZE")
    return res.status(422).json({ message: "File too large. Max size is 5MB" });
  if (err.message?.includes("Only image files"))
    return res.status(422).json({ message: err.message });
  console.error(err);
  res.status(500).json({ message: "Internal server error" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

module.exports = app;
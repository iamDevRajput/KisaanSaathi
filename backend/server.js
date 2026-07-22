const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();
const connectDB = require("./config/db");

const app = express();
const PORT = process.env.PORT || 5000;

// ── Middleware ──
app.use(cors());
app.use(express.json());

// Serve static files (uploads)
app.use('/uploads', express.static('uploads'));

// ── Routes ──
const apiRoutes = require("./routes");
app.use("/api", apiRoutes);

// ── Health check ──
app.get("/", (req, res) => {
  res.json({ status: "KisanSathi backend is running 🌿" });
});

// ── Start ──
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`✅ Express server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ Server startup failed:", err.message);
    process.exit(1);
  });
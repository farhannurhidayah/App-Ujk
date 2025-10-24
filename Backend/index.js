// ===== index.js =====
// require('dotenv').config();
const express = require("express");
const app = express();
const cors = require("cors");

// const detailRoutes = require('./routes/detailRoutes')
const layananRoutes = require("./routes/layananRoutes");
const pemesananRoutes = require("./routes/pemesananRoutes");
const pelangganRoutes = require("./routes/pelangganRoutes");

app.use(cors());
app.use(express.json());

app.use("/api/layanan", layananRoutes);
app.use("/api/pelanggan", pelangganRoutes);
app.use("/api/pemesanan", pemesananRoutes);
// app.use('/api/detail', detailRoutes)

// Jalankan server
const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
});

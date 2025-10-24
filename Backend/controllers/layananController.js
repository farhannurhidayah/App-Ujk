const pool = require("../config/db");

module.exports = {
  // ================= GET ALL LAYANAN =================
  getAllDetail: async (req, res, next) => {
    try {
      // Query untuk mengambil semua data layanan dari tabel 'layanan'
      const [rows] = await pool.execute("SELECT * FROM layanan");

      // Kirim hasil query sebagai response JSON
      res.json(rows);
    } catch (err) {
      // Jika terjadi error, cetak ke console agar developer bisa melihat
      console.error("Database error:", err);

      // Lanjutkan error ke middleware error handler Express
      next(err);
    }
  },

  // ================= GET LAYANAN BY ID =================
  getbyid: async (req, res, next) => {
    try {
      // Ambil ID layanan dari parameter URL
      const id = parseInt(req.params.id, 10);

      // Query untuk mengambil layanan berdasarkan ID
      const [rows] = await pool.execute("SELECT * FROM layanan WHERE id = ?", [
        id,
      ]);

      // Jika tidak ditemukan, kembalikan response 404
      if (rows.length === 0)
        return res.status(404).json({ message: "Layanan tidak ditemukan" });

      // Jika ditemukan, kirim data layanan pertama (harusnya hanya satu row)
      res.json(rows[0]);
    } catch (err) {
      // Lanjutkan error ke middleware error handler
      next(err);
    }
  },

  // ================= CREATE LAYANAN =================
  create: async (req, res, next) => {
    try {
      // Ambil data dari request body
      const { jenis_layanan, harga_per_kg } = req.body;

      // Validasi input wajib: jika kosong, kembalikan error 400
      if (!jenis_layanan || !harga_per_kg) {
        return res.status(400).json({
          error: "jenis_layanan dan harga_per_kg wajib diisi",
        });
      }

      // Insert layanan baru ke tabel 'layanan'
      // ID otomatis dibuat karena kolom id adalah AUTO_INCREMENT
      const [result] = await pool.execute(
        "INSERT INTO layanan (jenis_layanan, harga_per_kg) VALUES (?, ?)",
        [jenis_layanan, harga_per_kg]
      );

      // Response JSON berisi data layanan yang baru dibuat
      res.status(201).json({
        id: result.insertId, // ID yang dibuat otomatis oleh MySQL
        jenis_layanan,
        harga_per_kg,
      });
    } catch (err) {
      // Lanjutkan error ke middleware error handler
      next(err);
    }
  },

  // ================= UPDATE LAYANAN =================
  update: async (req, res, next) => {
    try {
      // Ambil ID layanan dari parameter URL
      const id = parseInt(req.params.id, 10);

      // Ambil data dari request body
      const { jenis_layanan, harga_per_kg } = req.body;

      // Arrays untuk menampung field yang akan diupdate dan nilainya
      const fields = [];
      const values = [];

      // Jika ada jenis_layanan baru, tambahkan ke field update
      if (jenis_layanan !== undefined) {
        fields.push("jenis_layanan = ?");
        values.push(jenis_layanan);
      }

      // Jika ada harga_per_kg baru, tambahkan ke field update
      if (harga_per_kg !== undefined) {
        fields.push("harga_per_kg = ?");
        values.push(harga_per_kg);
      }

      // Jika tidak ada field yang diupdate, kembalikan error
      if (fields.length === 0)
        return res
          .status(400)
          .json({ message: "Tidak ada data untuk diupdate" });

      // Tambahkan ID layanan ke akhir array values untuk WHERE clause
      values.push(id);

      // Buat query UPDATE dinamis berdasarkan field yang diupdate
      const sql = `UPDATE layanan SET ${fields.join(", ")} WHERE id = ?`;

      // Jalankan query update
      const [result] = await pool.execute(sql, values);

      // Jika tidak ada row yang terpengaruh, berarti ID tidak ditemukan
      if (result.affectedRows === 0)
        return res.status(404).json({ message: "Layanan tidak ditemukan" });

      // Kirim response sukses
      res.json({ message: "Layanan berhasil diupdate" });
    } catch (err) {
      // Lanjutkan error ke middleware error handler
      next(err);
    }
  },

  // ================= DELETE LAYANAN =================
  remove: async (req, res, next) => {
    try {
      // Ambil ID layanan dari parameter URL
      const id = parseInt(req.params.id, 10);

      // Jalankan query DELETE untuk menghapus layanan berdasarkan ID
      const [result] = await pool.execute("DELETE FROM layanan WHERE id = ?", [
        id,
      ]);

      // Jika tidak ada row yang terhapus, ID tidak ditemukan
      if (result.affectedRows === 0)
        return res.status(404).json({ message: "Layanan tidak ditemukan" });

      // Kirim response sukses
      res.json({ message: "Layanan berhasil dihapus" });
    } catch (err) {
      // Lanjutkan error ke middleware error handler
      next(err);
    }
  },
};

const pool = require("../config/db");

module.exports = {
  // ================= GET ALL PELANGGAN =================
  getAllDetail: async (req, res, next) => {
    try {
      // Ambil semua data pelanggan
      const [rows] = await pool.execute("SELECT * FROM pelanggan");
      res.json(rows);
    } catch (err) {
      console.error("Database error:", err);
      next(err);
    }
  },

  // ================= GET PELANGGAN BY ID =================
  getbyid: async (req, res, next) => {
    try {
      const id = parseInt(req.params.id, 10);

      // Query untuk mengambil pelanggan berdasarkan ID
      const [rows] = await pool.execute(
        "SELECT * FROM pelanggan WHERE id = ?",
        [id]
      );

      if (rows.length === 0)
        return res.status(404).json({ message: "Pelanggan tidak ditemukan" });

      res.json(rows[0]);
    } catch (err) {
      next(err);
    }
  },

  // ================= CREATE PELANGGAN =================
  create: async (req, res, next) => {
    try {
      const { nama_pelanggan, no_hp } = req.body;

      // Validasi input wajib
      if (!nama_pelanggan || !no_hp) {
        return res
          .status(400)
          .json({ error: "nama_pelanggan dan no_hp wajib diisi" });
      }

      // Insert pelanggan baru, id auto increment otomatis
      const [result] = await pool.execute(
        "INSERT INTO pelanggan (nama_pelanggan, no_hp) VALUES (?, ?)",
        [nama_pelanggan, no_hp]
      );

      // Response JSON berisi data pelanggan baru
      res.status(201).json({
        id: result.insertId,
        nama_pelanggan,
        no_hp,
      });
    } catch (err) {
      next(err);
    }
  },

  // ================= UPDATE PELANGGAN =================
  update: async (req, res, next) => {
    try {
      const id = parseInt(req.params.id, 10);
      const { nama_pelanggan, no_hp } = req.body;

      const fields = [];
      const values = [];

      // Jika ada nama_pelanggan baru, tambahkan ke update
      if (nama_pelanggan !== undefined) {
        fields.push("nama_pelanggan = ?");
        values.push(nama_pelanggan);
      }

      // Jika ada no_hp baru, tambahkan ke update
      if (no_hp !== undefined) {
        fields.push("no_hp = ?");
        values.push(no_hp);
      }

      // Jika tidak ada field untuk diupdate
      if (fields.length === 0)
        return res
          .status(400)
          .json({ message: "Tidak ada data untuk diupdate" });

      // Tambahkan id untuk WHERE clause
      values.push(id);

      // Jalankan query update
      const sql = `UPDATE pelanggan SET ${fields.join(", ")} WHERE id = ?`;
      const [result] = await pool.execute(sql, values);

      if (result.affectedRows === 0)
        return res.status(404).json({ message: "Pelanggan tidak ditemukan" });

      res.json({ message: "Pelanggan berhasil diupdate" });
    } catch (err) {
      next(err);
    }
  },

  // ================= DELETE PELANGGAN =================
  remove: async (req, res, next) => {
    try {
      const id = parseInt(req.params.id, 10);

      // Hapus pelanggan berdasarkan ID
      const [result] = await pool.execute(
        "DELETE FROM pelanggan WHERE id = ?",
        [id]
      );

      if (result.affectedRows === 0)
        return res.status(404).json({ message: "Pelanggan tidak ditemukan" });

      res.json({ message: "Pelanggan berhasil dihapus" });
    } catch (err) {
      next(err);
    }
  },
};

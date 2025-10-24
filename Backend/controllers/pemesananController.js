const pool = require("../config/db");

module.exports = {
  // GET ALL PEMESANAN
  getAllDetail: async (req, res, next) => {
    try {
      const [rows] = await pool.execute(`
        SELECT o.*, l.jenis_layanan, l.harga_per_kg 
        FROM orders o 
        LEFT JOIN layanan l ON o.layanan_id = l.id
      `);
      res.json(rows);
    } catch (err) {
      next(err);
    }
  },

  // GET PEMESANAN BY ID
  getbyid: async (req, res, next) => {
    try {
      const id = parseInt(req.params.id, 10);
      const [rows] = await pool.execute(
        `
        SELECT o.*, l.jenis_layanan, l.harga_per_kg 
        FROM orders o 
        LEFT JOIN layanan l ON o.layanan_id = l.id 
        WHERE o.id = ?
      `,
        [id]
      );

      if (rows.length === 0)
        return res.status(404).json({ message: "Pemesanan tidak ditemukan" });

      res.json(rows[0]);
    } catch (err) {
      next(err);
    }
  },

  // CREATE PEMESANAN
  create: async (req, res, next) => {
    try {
      const { nama_pelanggan, no_hp, berat, layanan_id, total_harga } =
        req.body;

      // Validasi
      if (!nama_pelanggan || !no_hp || !berat || !layanan_id || !total_harga)
        return res.status(400).json({ error: "Semua field wajib diisi" });

      const [result] = await pool.execute(
        "INSERT INTO orders (nama_pelanggan, no_hp, berat, layanan_id, total_harga) VALUES (?, ?, ?, ?, ?)",
        [
          nama_pelanggan,
          no_hp,
          parseFloat(berat),
          parseInt(layanan_id),
          parseFloat(total_harga),
        ]
      );

      res.status(201).json({
        id: result.insertId,
        message: "Pemesanan berhasil dibuat",
      });
    } catch (err) {
      next(err);
    }
  },

  // UPDATE PEMESANAN
  update: async (req, res, next) => {
    try {
      const id = parseInt(req.params.id, 10);
      const { nama_pelanggan, no_hp, berat, layanan_id, total_harga } =
        req.body;

      const fields = [];
      const values = [];

      if (nama_pelanggan !== undefined) {
        fields.push("nama_pelanggan=?");
        values.push(nama_pelanggan);
      }
      if (no_hp !== undefined) {
        fields.push("no_hp=?");
        values.push(no_hp);
      }
      if (berat !== undefined) {
        fields.push("berat=?");
        values.push(parseFloat(berat));
      }
      if (layanan_id !== undefined) {
        fields.push("layanan_id=?");
        values.push(parseInt(layanan_id));
      }
      if (total_harga !== undefined) {
        fields.push("total_harga=?");
        values.push(parseFloat(total_harga));
      }

      if (fields.length === 0)
        return res
          .status(400)
          .json({ message: "Tidak ada data untuk diupdate" });

      values.push(id);

      const sql = `UPDATE orders SET ${fields.join(", ")} WHERE id=?`;
      const [result] = await pool.execute(sql, values);

      if (result.affectedRows === 0)
        return res.status(404).json({ message: "Pemesanan tidak ditemukan" });

      res.json({ message: "Pemesanan berhasil diupdate" });
    } catch (err) {
      next(err);
    }
  },

  // DELETE PEMESANAN
  remove: async (req, res, next) => {
    try {
      const id = parseInt(req.params.id, 10);
      const [result] = await pool.execute("DELETE FROM orders WHERE id=?", [
        id,
      ]);

      if (result.affectedRows === 0)
        return res.status(404).json({ message: "Pemesanan tidak ditemukan" });

      res.json({ message: "Pemesanan berhasil dihapus" });
    } catch (err) {
      next(err);
    }
  },
};

const pool = require("../config/db");

module.exports = {
  getAllDetail: async (req, res, next) => {
    try {
      const [rows] = await pool.execute("SELECT * FROM layanan");
      res.json(rows);
    } catch (err) {
      console.error('Database error:', err);
      next(err);
    }
  }
}
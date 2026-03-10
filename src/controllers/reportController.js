const pool = require("../config/db");

const getCarbonReport = async (req, res, next) => {
  try {
    const query = `
      SELECT DATE(created_at) as date,
             SUM(carbon_saved_kg) as total_carbon
      FROM carbon_tracking ct
      JOIN devices d ON ct.device_id = d.id
      WHERE d.user_id = $1
      GROUP BY DATE(created_at)
      ORDER BY DATE(created_at);
    `;

    const result = await pool.query(query, [req.user.id]);

    res.json(result.rows);

  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCarbonReport,
};
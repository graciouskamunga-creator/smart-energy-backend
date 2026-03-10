const pool = require("../config/db");

const createMaintenance = async (req, res, next) => {
  try {
    const { device_id, description, performed_by, maintenance_cost } = req.body;

    const query = `
      INSERT INTO maintenance_logs
      (device_id, description, performed_by, maintenance_cost)
      VALUES ($1,$2,$3,$4)
      RETURNING *;
    `;

    const result = await pool.query(query, [
      device_id,
      description,
      performed_by,
      maintenance_cost
    ]);

    res.status(201).json(result.rows[0]);

  } catch (error) {
    next(error);
  }
};

module.exports = { createMaintenance };
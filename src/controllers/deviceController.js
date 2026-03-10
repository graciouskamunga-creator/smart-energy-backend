const pool = require("../config/db");

const createDevice = async (req, res, next) => {
  try {
    const {
      device_name,
      location,
      latitude,
      longitude,
      capacity_kw,
      inverter_model,
      installation_date
    } = req.body;

    const query = `
      INSERT INTO devices 
      (user_id, device_name, location, latitude, longitude, capacity_kw, inverter_model, installation_date)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
      RETURNING *;
    `;

    const values = [
      req.user.id,
      device_name,
      location,
      latitude,
      longitude,
      capacity_kw,
      inverter_model,
      installation_date
    ];

    const result = await pool.query(query, values);

    res.status(201).json(result.rows[0]);

  } catch (error) {
    next(error);
  }
};

const getUserDevices = async (req, res, next) => {
  try {
    const result = await pool.query(
      `SELECT * FROM devices WHERE user_id = $1`,
      [req.user.id]
    );

    res.json(result.rows);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createDevice,
  getUserDevices,
};
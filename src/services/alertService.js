const pool = require("../config/db");

const generateAlert = async (deviceId, type, message, severity = "medium") => {
  const query = `
    INSERT INTO alerts 
    (device_id, alert_type, message, severity)
    VALUES ($1, $2, $3, $4)
    RETURNING *;
  `;

  const values = [deviceId, type, message, severity];

  const result = await pool.query(query, values);
  return result.rows[0];
};

const checkEnergyThresholds = async (deviceId, energyKwh, temperature) => {
  if (energyKwh < 1) {
    await generateAlert(
      deviceId,
      "Low Production",
      "Energy production below expected threshold",
      "high"
    );
  }

  if (temperature > 60) {
    await generateAlert(
      deviceId,
      "Overheating",
      "Panel temperature exceeds safe level",
      "critical"
    );
  }
};

module.exports = {
  generateAlert,
  checkEnergyThresholds,
};
const pool = require("../config/db");

const EMISSION_FACTOR = 0.92; // kg CO2 per kWh

const calculateCarbonSaved = (energyKwh) => {
  return energyKwh * EMISSION_FACTOR;
};

const storeCarbonRecord = async (deviceId, energyKwh) => {
  const carbonSaved = calculateCarbonSaved(energyKwh);

  const query = `
    INSERT INTO carbon_tracking 
    (device_id, energy_generated_kwh, emission_factor, carbon_saved_kg)
    VALUES ($1, $2, $3, $4)
    RETURNING *;
  `;

  const values = [deviceId, energyKwh, EMISSION_FACTOR, carbonSaved];

  const result = await pool.query(query, values);

  return result.rows[0];
};

module.exports = {
  calculateCarbonSaved,
  storeCarbonRecord,
};
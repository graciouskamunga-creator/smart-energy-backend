const pool = require("../config/db");
const { storeCarbonRecord } = require("../services/carbonService");
const { checkEnergyThresholds } = require("../services/alertService");


const logger = require("../utils/logger");

const logEnergyData = async (req, res, next) => {
  try {
    const {
      device_id,
      voltage,
      current,
      power_kw,
      energy_kwh,
      battery_level,
      temperature,
      irradiance,
      inverter_status
    } = req.body;

    logger.info(`Energy log received from device ${device_id}`);

    const query = `
      INSERT INTO energy_logs
      (device_id, voltage, current, power_kw, energy_kwh,
       battery_level, temperature, irradiance, inverter_status)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
      RETURNING *;
    `;

    const values = [
     device_id,

     voltage,

     current,

     power_kw,

     energy_kwh,

     battery_level,

     temperature,

     irradiance,

inverter_status

];

    const result = await pool.query(query, values);

    // Store carbon record and check thresholds/alerts
    if (result.rows[0]) {
      await storeCarbonRecord(device_id, energy_kwh);
      
      // Check thresholds and trigger alerts (passing energy_kwh and temperature)
      await checkEnergyThresholds(device_id, energy_kwh, temperature);
    }

    res.status(201).json({
      message: "Energy data logged successfully",
      data: result.rows[0]
    });

  } catch (error) {
    logger.error(`Error logging energy data: ${error.message}`);
    next(error);
  }
};

module.exports = {
  logEnergyData
};

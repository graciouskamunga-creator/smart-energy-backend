const pool = require("../config/db");


//  USER DASHBOARD 

const getUserDashboard = async (userId) => {

  const summaryQuery = `
    SELECT 
      COALESCE(SUM(e.energy_kwh),0) AS total_energy,
      COALESCE(SUM(ct.carbon_saved_kg),0) AS total_carbon
    FROM devices d
    LEFT JOIN energy_logs e ON d.id = e.device_id
    LEFT JOIN carbon_tracking ct ON d.id = ct.device_id
    WHERE d.user_id = $1;
  `;

  const alertsQuery = `
    SELECT COUNT(*) AS active_alerts
    FROM alerts a
    JOIN devices d ON a.device_id = d.id
    WHERE d.user_id = $1 AND a.is_resolved = false;
  `;

  const devicesQuery = `
    SELECT COUNT(*) AS total_devices
    FROM devices
    WHERE user_id = $1;
  `;

  const [summary, alerts, devices] = await Promise.all([
    pool.query(summaryQuery, [userId]),
    pool.query(alertsQuery, [userId]),
    pool.query(devicesQuery, [userId]),
  ]);

  return {
    total_energy: summary.rows[0].total_energy,
    total_carbon_saved: summary.rows[0].total_carbon,
    active_alerts: alerts.rows[0].active_alerts,
    total_devices: devices.rows[0].total_devices,
  };
};


//ADMIN DASHBOARD 

const getAdminDashboard = async () => {

  const totalUsers = await pool.query(`SELECT COUNT(*) FROM users`);
  const totalDevices = await pool.query(`SELECT COUNT(*) FROM devices`);
  const totalEnergy = await pool.query(`SELECT COALESCE(SUM(energy_kwh),0) FROM energy_logs`);
  const totalCarbon = await pool.query(`SELECT COALESCE(SUM(carbon_saved_kg),0) FROM carbon_tracking`);
  const totalAlerts = await pool.query(`SELECT COUNT(*) FROM alerts`);
  const criticalAlerts = await pool.query(`
    SELECT COUNT(*) FROM alerts 
    WHERE severity = 'critical' AND is_resolved = false
  `);

  return {
    total_users: totalUsers.rows[0].count,
    total_devices: totalDevices.rows[0].count,
    total_energy: totalEnergy.rows[0].coalesce,
    total_carbon_saved: totalCarbon.rows[0].coalesce,
    total_alerts: totalAlerts.rows[0].count,
    critical_alerts: criticalAlerts.rows[0].count,
  };
};

module.exports = {
  getUserDashboard,
  getAdminDashboard,
};
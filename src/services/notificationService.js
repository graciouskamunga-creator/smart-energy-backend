const pool = require("../config/db");

const createNotification = async (userId, alertId, type = "in-app") => {
  const query = `
    INSERT INTO notifications 
    (user_id, alert_id, notification_type, delivery_status)
    VALUES ($1, $2, $3, $4)
    RETURNING *;
  `;

  const values = [userId, alertId, type, "sent"];

  const result = await pool.query(query, values);

  return result.rows[0];
};

module.exports = {
  createNotification,
};
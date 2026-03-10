const { getUserDashboard, getAdminDashboard } = require("../services/dashboardService");

const userDashboard = async (req, res, next) => {
  try {
    const data = await getUserDashboard(req.user.id);
    res.json(data);
  } catch (error) {
    next(error);
  }
};

const adminDashboard = async (req, res, next) => {
  try {
    const data = await getAdminDashboard();
    res.json(data);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  userDashboard,
  adminDashboard,
};
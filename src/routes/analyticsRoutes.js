const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const {
  userDashboard,
  adminDashboard
} = require("../controllers/analyticsController");

router.get("/user-dashboard", auth, userDashboard);

router.get(
  "/admin-dashboard",
  auth,
  authorizeRoles("admin"),
  adminDashboard
);

module.exports = router;
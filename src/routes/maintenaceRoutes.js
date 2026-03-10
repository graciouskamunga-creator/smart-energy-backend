const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const { createMaintenance } = require("../controllers/maintenanceController");

router.post("/", auth, createMaintenance);

module.exports = router;
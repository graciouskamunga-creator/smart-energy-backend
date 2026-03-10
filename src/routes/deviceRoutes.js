const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const {
  createDevice,
  getUserDevices
} = require("../controllers/deviceController");

router.post("/", auth, createDevice);
router.get("/", auth, getUserDevices);

module.exports = router;
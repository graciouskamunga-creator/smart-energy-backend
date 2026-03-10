const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const { logEnergyData } = require("../controllers/energyController");

router.post("/", auth, logEnergyData);

module.exports = router;
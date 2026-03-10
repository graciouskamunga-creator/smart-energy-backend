const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const { getCarbonReport } = require("../controllers/reportController");

router.get("/carbon", auth, getCarbonReport);

module.exports = router;
const router = require("express").Router();
const c = require("../controllers/bookingController");
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

router.post("/", auth, role("customer"), c.bookEvent);

module.exports = router;

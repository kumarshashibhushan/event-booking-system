const router = require("express").Router();
const c = require("../controllers/eventController");
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

router.post("/", auth, role("organizer"), c.createEvent);
router.put("/:id", auth, role("organizer"), c.updateEvent);
router.get("/", auth, c.getEvents);

module.exports = router;

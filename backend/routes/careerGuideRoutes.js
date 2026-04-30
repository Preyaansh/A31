const express = require("express");
const router = express.Router();
const controller = require("../controllers/careerGuideController");

router.post("/", controller.createGuide);
router.get("/", controller.getGuides);
router.put("/assign", controller.assignGuide);

module.exports = router;
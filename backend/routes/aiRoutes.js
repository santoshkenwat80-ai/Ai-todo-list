// routes/aiRoutes.js
const express = require("express");
const router = express.Router();
const {
  generateTasks,
  breakdownTask,
  getSuggestions,
  getDailyPlan,
} = require("../controllers/aiController");
const { protect } = require("../middleware/authMiddleware");

// All AI routes are protected
router.use(protect);

router.post("/generate-tasks", generateTasks);
router.post("/breakdown", breakdownTask);
router.post("/suggest", getSuggestions);
router.post("/daily-plan", getDailyPlan);

module.exports = router;

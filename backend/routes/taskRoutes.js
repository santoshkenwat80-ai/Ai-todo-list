// routes/taskRoutes.js
const express = require("express");
const router = express.Router();
const {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  getStats,
} = require("../controllers/taskController");
const { protect } = require("../middleware/authMiddleware");

// All task routes are protected
router.use(protect);

router.get("/stats", getStats); // Must be before /:id
router.route("/").get(getTasks).post(createTask);
router.route("/:id").put(updateTask).delete(deleteTask);

module.exports = router;

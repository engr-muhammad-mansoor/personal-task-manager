const express = require("express");
const router = express.Router();
const taskController = require("../controllers/taskController");
const authMiddleware = require("../middlewares/authMiddleware");

// Protected routes
router.post("/", authMiddleware, taskController.createTask);
router.put("/:id", authMiddleware, taskController.updateTask);
router.delete("/:id", authMiddleware, taskController.deleteTask);
router.patch("/:id/complete", authMiddleware, taskController.markTaskAsCompleted);
router.get("/", authMiddleware, taskController.getTasks);

module.exports = router;

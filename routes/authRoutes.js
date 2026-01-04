const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const authMiddleware = require("../middlewares/authMiddleware");

router.post("/register", authController.register);
router.post("/login", authController.login);
router.put("/reset-password", authController.resetPassword);
router.put("/forgot-password", authController.passwordRecovery);
router.post("/change-password", authMiddleware, authController.changePassword);

module.exports = router;

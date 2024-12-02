const express = require("express");
const router = express.Router();

const authController = require("../controllers/auth");
const { verifyToken } = require("../middlewares/auth");
const { asyncHandler } = require("../middlewares/asyncHandler");
router.post("/register", asyncHandler(authController.register));
router.post("/login", asyncHandler(authController.login));
router.post("/verify-token", verifyToken, (req, res) => {
    res.status(200).json({ isSuccess: true, user: req.user });
});

module.exports = router;

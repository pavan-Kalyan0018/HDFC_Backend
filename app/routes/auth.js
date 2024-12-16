const express = require("express");
const router = express.Router();

const authController = require("../controllers/auth");
const { verifyToken } = require("../middlewares/auth");
const { asyncHandler } = require("../middlewares/asyncHandler");
router.post("/register", asyncHandler(authController.register));
router.post("/login", asyncHandler(authController.login));
router.post("/verify-token", verifyToken, authController.verifyToken);
router.post("/logout", asyncHandler(authController.logout));
router.post("/validateEmail", asyncHandler(authController.validateEmail));
router.post("/updatePassword", asyncHandler(authController.updatePassword));
router.get("/:id", asyncHandler(authController.getuserdetailsById));



module.exports = router;

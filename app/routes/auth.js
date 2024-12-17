const express = require("express");
const router = express.Router();

const authController = require("../controllers/auth");
const { verifyToken } = require("../middlewares/auth");
const { asyncHandler } = require("../middlewares/asyncHandler");

router.post("/register", asyncHandler(authController.register));
router.post("/login", asyncHandler(authController.login));
router.post("/verify-token", verifyToken, asyncHandler(authController.verifyToken));
router.post("/logout", verifyToken, asyncHandler(authController.logout));
router.post("/validateEmail", asyncHandler(authController.validateEmail));
router.post("/updatePassword", asyncHandler(authController.updatePassword));
router.get("/getallusers", verifyToken, asyncHandler(authController.getAllUsers));
router.get("/getliveusers", verifyToken, asyncHandler(authController.getLiveUsers));
router.get("/getloggedinusers", verifyToken, asyncHandler(authController.getLoggedInUsers));
router.get("/:id", verifyToken, asyncHandler(authController.getuserdetailsById));


module.exports = router;
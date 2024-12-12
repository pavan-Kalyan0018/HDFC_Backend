const express = require("express");
const router = express.Router();
const games = require("./games");
const auth = require("./auth");
router.use("/auth", auth);
router.use("/games", games);
module.exports = router;
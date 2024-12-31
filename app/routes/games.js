const express = require("express");
const router = express.Router();

const authController = require("../controllers/games");
const { verifyToken } = require("../middlewares/auth");
const { asyncHandler } = require("../middlewares/asyncHandler");
router.post("/sudukoscore", asyncHandler(authController.saveSudokuScore));
router.get(
  "/getsudukuleaderboard",
  verifyToken,
  asyncHandler(authController.getLeaderboardsuduko)
);
router.get(
  "/getchessleaderboard",
  verifyToken,
  asyncHandler(authController.getChessLeaderboard)
);
router.get(
  "/getscrabbleleaderboard",
  verifyToken,
  asyncHandler(authController.getScrabbleLeaderboard)
);
router.get(
  "/gettoplayers",
  verifyToken,
  asyncHandler(authController.getTopPlayers)
);

router.post("/chessscore", asyncHandler(authController.saveChessScore));
router.post("/scrabble", asyncHandler(authController.saveScrabbleScore));


module.exports = router;

module.exports = router;

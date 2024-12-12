const { SudokuScore, User,ChessScore } = require("../../models");

const saveScore = async (req, res) => {
  const {
    userId,
    score,
    difficulty,
    time,
    helpnote,
    helpsolve,
    helpnotime,
    numHints,
  } = req.body;

  const user = await User.findByPk(userId);

  if (!user) {
    return res.status(404).json({ message: "User not found." });
  }

  const newScore = await SudokuScore.create({
    userId,
    score,
    difficulty,
    time,
    helpnote,
    helpsolve,
    helpnotime,
    numHints,
  });

  return res.status(201).json({
    message: "Score saved successfully.",
    data: newScore,
  });
};
const saveChessScore = async (req, res) => {
  try {
    const { blackTime, gameType, userId, whiteScore, whiteTime, winner } = req.body;
    console.log("Request Body:", req.body);

    // Validate required fields
    if (!userId || blackTime === undefined || whiteTime === undefined || whiteScore === undefined) {
      return res.status(400).json({ message: "Missing required fields." });
    }

    // Check if user exists
    const user = await User.findByPk(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    // Create chess score entry
    const newChessScore = await ChessScore.create({
      userId,
      winner,
      black_time: blackTime,
      white_time: whiteTime,
      game_type: gameType,
      white_score: whiteScore,
    });

    // Respond with success
    return res.status(201).json({
      message: "Chess score saved successfully.",
      data: newChessScore,
    });

  } catch (error) {
    // Log the error for debugging
    console.error("Error saving chess score:", error);

    // Respond with an appropriate error message
    return res.status(500).json({
      message: "Internal server error. Please try again later.",
      error: error.message, // Optional: include this for more debugging details
    });
  }
};

module.exports = {
  saveScore,
  saveChessScore,
};

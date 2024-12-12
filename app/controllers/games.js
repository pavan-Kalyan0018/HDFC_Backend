const { SudokuScore, User } = require('../../models');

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
    return res.status(404).json({ message: 'User not found.' });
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
    message: 'Score saved successfully.',
    data: newScore,
  });
};
const saveChessScore = async (req, res) => {
  const {
    userId,
    evt,
    winner,
    blackTime,
    whiteTime,
    gameType,
    whiteScore,
  } = req.body;

  const user = await User.findByPk(userId);
  if (!user) {
    return res.status(404).json({ message: 'User not found.' });
  }

  const newChessScore = await ChessScore.create({
    userId,
    evt,
    winner,
    blackTime,
    whiteTime,
    gameType,
    whiteScore,
  });
  return res.status(201).json({
    message: 'Chess score saved successfully.',
    data: newChessScore,
  });
};
module.exports = {
  saveScore,
  saveChessScore
};

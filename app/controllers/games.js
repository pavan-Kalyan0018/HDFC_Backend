const { SudokuScore, User,ChessScore,Scrabble } = require("../../models");

const saveSudokuScore = async (req, res) => {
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

  // const user = await User.findByPk(userId);

  // if (!user) {
  //   return res.status(404).json({ message: "User not found." });
  // }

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

const getLeaderboardsuduko = async (req, res) => {
  try {
    const leaderboard = await SudokuScore.findAll({
      order: [
        ['score', 'DESC'],
        ['time', 'ASC'],
      ],
      include: [
        {
          model: User,
          attributes: ['id', 'employeeCode', 'name', 'email'],
        },
      ],
      limit: 10,
    });

    if (!leaderboard) {
      return res.status(500).json({
        message: 'Error fetching leaderboard.',
      });
    }

    const standardizedLeaderboard = leaderboard.map((entry) => {
      const { User, score, time, ...rest } = entry.toJSON();
      return {
        ...rest,
        score,
        time,
        userId: User.id,
        employeeCode: User.employeeCode,
        name: User.name,
        email: User.email,
      };
    });

    const uniqueLeaderboard = [];
    const userIds = new Set();

    for (const entry of standardizedLeaderboard) {
      if (!userIds.has(entry.userId)) {
        uniqueLeaderboard.push(entry);
        userIds.add(entry.userId);
      }
    }

    return res.status(200).json({
      message: 'Leaderboard fetched successfully.',
      data: uniqueLeaderboard,
    });
  } catch (error) {
    return res.status(500).json({
      message: 'An error occurred while fetching the leaderboard.',
      error: error.message,
    });
  }
};



const saveChessScore = async (req, res) => {
  const { blackTime, gameType, userId, whiteScore, whiteTime, winner } = req.body;

  if (!userId || blackTime === undefined || whiteTime === undefined || whiteScore === undefined) {
    return res.status(400).json({ message: "Missing required fields." });
  }

  const user = await User.findByPk(userId);
  if (!user) {
    return res.status(404).json({ message: "User not found." });
  }

  const newChessScore = await ChessScore.create({
    userId,
    winner,
    black_time: blackTime,
    white_time: whiteTime,
    game_type: gameType,
    white_score: whiteScore,
  });

  return res.status(201).json({
    message: "Chess score saved successfully.",
    data: newChessScore,
  });
};

const getChessLeaderboard = async (req, res) => {
  try {
    const leaderboard = await ChessScore.findAll({
      order: [
        ['white_score', 'DESC'],
        ['white_time', 'ASC'],
      ],
      include: [
        {
          model: User,
          attributes: ['id', 'employeeCode', 'name', 'email'],
        },
      ],
      limit: 10,
    });

    if (!leaderboard) {
      return res.status(500).json({
        message: 'Error fetching chess leaderboard.',
      });
    }

    const standardizedLeaderboard = leaderboard.map((entry) => {
      const { User, white_score, white_time, ...rest } = entry.toJSON();
      return {
        ...rest,
        score: white_score, // Map white_score to score
        time: Math.round(white_time / 60000),  // Map white_time to time
        userId: User.id,
        employeeCode: User.employeeCode,
        name: User.name,
        email: User.email,
      };
    });

    const uniqueLeaderboard = [];
    const userIds = new Set();

    for (const entry of standardizedLeaderboard) {
      if (!userIds.has(entry.userId)) {
        uniqueLeaderboard.push(entry);
        userIds.add(entry.userId);
      }
    }

    return res.status(200).json({
      message: 'Chess leaderboard fetched successfully.',
      data: uniqueLeaderboard,
    });
  } catch (error) {
    return res.status(500).json({
      message: 'An error occurred while fetching the chess leaderboard.',
      error: error.message,
    });
  }
};

const getuserBygame = async (req, res) => {
  const id = req.params.id;
  const user = await User.findOne({ where: { id: id } });
  if (user) {
    return res.json({
      isSuccess: true,
      user:{
        name:user.name,
        choosegame:user.choosegame
      }
    });
  } else {
    return res.json({
      isSuccess: false,
      msg: "User not found",
    });
  }
};
const getTopPlayers = async (req, res) => {
  try {
    const sudokuTopPlayers = await SudokuScore.findAll({
      order: [['score', 'DESC']],
      include: [{ model: User, attributes: ['id', 'employeeCode', 'name', 'email'] }],
    });

    const standardizedSudoku = sudokuTopPlayers.map((entry) => {
      const { User, score, time } = entry.toJSON();
      return {
        game: 'Sudoku',
        score,
        time,
        userId: User.id,
        employeeCode: User.employeeCode,
        name: User.name,
        email: User.email,
      };
    });

    const chessTopPlayers = await ChessScore.findAll({
      order: [['white_score', 'DESC']],
      include: [{ model: User, attributes: ['id', 'employeeCode', 'name', 'email'] }],
    });

    const standardizedChess = chessTopPlayers.map((entry) => {
      const { User, white_score, white_time } = entry.toJSON();
      return {
        game: 'Chess',
        score: Math.round(white_score),
        time: Math.round(white_time / 60000), // Convert time to minutes
        userId: User.id,
        employeeCode: User.employeeCode,
        name: User.name,
        email: User.email,
      };
    });

    const scrabbleTopPlayers = await Scrabble.findAll({
      order: [['playerScore', 'DESC']],
      include: [{ model: User, attributes: ['id', 'employeeCode', 'name', 'email'] }],
    });

    const standardizedScrabble = scrabbleTopPlayers.map((entry) => {
      const { User, playerScore, completedTime } = entry.toJSON();
      return {
        game: 'Scrabble',
        score: Math.round(playerScore), // Use playerScore for leaderboard
        time: Math.round(completedTime / 60000), // Convert time to minutes
        userId: User.id,
        employeeCode: User.employeeCode,
        name: User.name,
        email: User.email,
      };
    });

    const combinedLeaderboard = [
      ...standardizedSudoku,
      ...standardizedChess,
      ...standardizedScrabble,
    ].sort((a, b) => b.score - a.score); // Sort by score in descending order

    return res.status(200).json({
      message: 'Top players fetched successfully.',
      data: combinedLeaderboard,
    });
  } catch (error) {
    return res.status(500).json({
      message: 'An error occurred while fetching the top players.',
      error: error.message,
    });
  }
};


const saveScrabbleScore = async (req, res) => {
  console.log(req.body);  // Log incoming data for debugging
  const { userId, playerScore, computerScore, result, completedTime } = req.body;

  if (!userId || playerScore === undefined || computerScore === undefined || !result || !completedTime) {
    return res.status(400).json({ message: "Missing required fields." });
  }

  const user = await User.findByPk(userId);
  if (!user) {
    return res.status(404).json({ message: "User not found." });
  }

  const newScrabbleScore = await Scrabble.create({
    userId,
    playerScore,
    computerScore,
    result,
    completedTime,
  });

  return res.status(201).json({
    message: "Scrabble score saved successfully.",
    data: newScrabbleScore,
  });
};


const getScrabbleLeaderboard = (req, res) => {
  Scrabble.findAll({
    order: [
      ['playerScore', 'DESC'],
      ['completedTime', 'ASC'],
    ],
    include: [
      {
        model: User,
        attributes: ['id', 'employeeCode', 'name', 'email'],
      },
    ],
    limit: 10,
  })
    .then((leaderboard) => {
      if (!leaderboard) {
        return res.status(500).json({
          message: 'Error fetching Scrabble leaderboard.',
        });
      }

      const standardizedLeaderboard = leaderboard.map((entry) => {
        const { User, playerScore, completedTime } = entry.toJSON();
        return {
          game: 'Scrabble', // Specify the game name
          score: Math.round(playerScore), // Ensure the score is standardized
          time: Math.round(completedTime / 60000), // Convert time to minutes
          userId: User.id,
          employeeCode: User.employeeCode,
          name: User.name,
          email: User.email,
        };
      });

      const uniqueLeaderboard = [];
      const userIds = new Set();

      for (const entry of standardizedLeaderboard) {
        if (!userIds.has(entry.userId)) {
          uniqueLeaderboard.push(entry);
          userIds.add(entry.userId);
        }
      }

      return res.status(200).json({
        message: 'Scrabble leaderboard fetched successfully.',
        data: uniqueLeaderboard,
      });
    })
    .catch((error) => {
      return res.status(500).json({
        message: 'An error occurred while fetching the Scrabble leaderboard.',
        error: error.message,
      });
    });
};

module.exports = {
  saveSudokuScore,
  getLeaderboardsuduko,
  saveChessScore,
  getChessLeaderboard,
  getuserBygame,
  getTopPlayers,
  saveScrabbleScore,
  getScrabbleLeaderboard

};

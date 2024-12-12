'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class ChessScore extends Model {
    // Associations
    static associate(models) {
      // A ChessScore belongs to a User
      ChessScore.belongsTo(models.User, { foreignKey: 'userId' });
    }
  }

  ChessScore.init(
    {
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id',
        },
        onDelete: 'CASCADE',
      },
      winner: {
        type: DataTypes.STRING,
        allowNull: true,
        comment: 'The winner of the game',
      },
      black_time: {
        type: DataTypes.INTEGER,
        allowNull: true,
        comment: 'Time for the black player in seconds',
      },
      white_time: {
        type: DataTypes.INTEGER,
        allowNull: true,
        comment: 'Time for the white player in seconds',
      },
      game_type: {
        type: DataTypes.STRING,
        allowNull: false,
        comment: 'Type of game (e.g., standard chess, blitz)',
      },
      white_score: {
        type: DataTypes.INTEGER,
        allowNull: true,
        comment: 'Score of the white player',
      },
    },
    {
      sequelize,
      modelName: 'ChessScore',
      tableName: 'chess_scores',
      timestamps: true, // Adds createdAt and updatedAt fields
    }
  );

  return ChessScore;
};

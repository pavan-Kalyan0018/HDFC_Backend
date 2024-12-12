'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class SudokuScore extends Model {
    // Associations
    static associate(models) {
      // A SudokuScore belongs to a User
      SudokuScore.belongsTo(models.User, { foreignKey: 'userId' });
    }
  }

  SudokuScore.init(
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
      score: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      difficulty: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      time: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      helpnote: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
      },
      helpsolve: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
      },
      helpnotime: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
      },
      numHints: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: 'SudokuScore',
      tableName: 'sudoku_scores',
      timestamps: true,
    }
  );

  return SudokuScore;
};

'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      User.hasMany(models.SudokuScore, { // Assuming SudokuScore is the model for the 'sudoku_scores' table
        foreignKey: 'userId', // This should match the column name in the 'sudoku_scores' table
        as: 'scores', // This can be used to refer to related scores for a user
        onDelete: 'CASCADE',
      });
    }
  }
  User.init({
    employeeCode: DataTypes.STRING,
    name: DataTypes.STRING,
    email: DataTypes.STRING,
    mobilenumber: DataTypes.STRING,
    choosegame: DataTypes.STRING,
    password: DataTypes.STRING,
    passwordExpiry: DataTypes.DATE,
    isLoggedIn: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    lastLogin: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  }, {
    sequelize,
    tableName: "users",
    modelName: 'User',
  });
  return User;
};
"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // Existing association with SudokuScore
      User.hasMany(models.SudokuScore, {
        foreignKey: "userId",
        as: "scores",
        onDelete: "CASCADE",
      });
      User.hasMany(models.Scrabble, {
        foreignKey: "userId",
        as: "Scrabble",
        onDelete: "CASCADE",
      });
      // Many-to-many relationship with Role through UserRole
      User.belongsToMany(models.Role, {
        through: models.UserRole,
        foreignKey: "userId",
        as: "roles",
      });
    }
  }
  User.init(
    {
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
    },
    {
      sequelize,
      tableName: "users",
      modelName: "User",
    }
  );
  return User;
};

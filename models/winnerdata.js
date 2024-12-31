'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Scrabble extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Scrabble.belongsTo(models.User, { foreignKey: 'userId' });
    }
  }
  Scrabble.init({
    userId: DataTypes.INTEGER,
    playerScore: DataTypes.INTEGER,
    computerScore: DataTypes.INTEGER,
    result: DataTypes.STRING,
    completedTime: DataTypes.DATE
  }, {
    sequelize,
    tableName: "Scrabble",
    modelName: 'Scrabble',
  });
  return Scrabble;
};
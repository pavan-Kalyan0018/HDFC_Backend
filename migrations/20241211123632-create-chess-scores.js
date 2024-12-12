module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('chess_scores', {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
      },
      evt: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      winner: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      black_time: {
        type: Sequelize.INTEGER,
        allowNull: true,
      },
      white_time: {
        type: Sequelize.INTEGER,
        allowNull: true,
      },
      game_type: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      white_score: {
        type: Sequelize.INTEGER,
        allowNull: true,
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('chess_scores');
  },
};

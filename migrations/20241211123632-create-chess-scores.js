module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('chess_scores', {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
      },
      userId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id',
        },
        onDelete: 'CASCADE',
      },
      winner: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      black_time: {
        type: Sequelize.BIGINT,
        allowNull: true,
      },
      white_time: {
        type: Sequelize.BIGINT,
        allowNull: true,
      },
      game_type: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      white_score: {
        type: Sequelize.DOUBLE,
        allowNull: true,
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      updatedAt: {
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

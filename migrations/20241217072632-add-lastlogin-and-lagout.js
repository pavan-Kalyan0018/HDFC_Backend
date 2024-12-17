'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn('users', 'isLoggedIn', {
      type: Sequelize.BOOLEAN,
      defaultValue: false, // Default value
      allowNull: false,
    });
    await queryInterface.addColumn('users', 'lastLogin', {
      type: Sequelize.DATE,
      allowNull: true, // Nullable for users who haven't logged in yet
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeColumn('users', 'isLoggedIn');
    await queryInterface.removeColumn('users', 'lastLogin');
  },
};

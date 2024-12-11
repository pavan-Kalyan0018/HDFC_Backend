"use strict";

/** @type {import('sequelize-cli').Seeder} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert("roles", [
      {
        name: "SuperAdmin",
        description: "Has full access to all features: Games, Dashboard, Leaderboard, Reports.",
        permissions: `{"games":{"view":true,"manage":true},"dashboard":{"view":true,"manage":true},"leaderboard":{"view":true,"manage":true},"reports":{"view":true,"manage":true}}`,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Admin",
        description: "Has access to manage Games, Dashboard, Leaderboard, and view Reports.",
        permissions: `{"games":{"view":true,"manage":true},"dashboard":{"view":true,"manage":true},"leaderboard":{"view":true,"manage":true},"reports":{"view":true}}`,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "User",
        description: "Can access Games and view the Leaderboard.",
        permissions: `{"games":{"view":true},"leaderboard":{"view":true}}`,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("roles", null, {});
  },
};

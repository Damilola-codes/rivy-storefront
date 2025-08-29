"use strict";

const { v4: uuidv4 } = require("uuid");

module.exports = {
  async up(queryInterface, Sequelize) {
    // fetch valid catalogs & carts
    const catalogs = await queryInterface.sequelize.query(
      `SELECT id FROM "Catalogs" LIMIT 1;`,
      { type: Sequelize.QueryTypes.SELECT }
    );

    const carts = await queryInterface.sequelize.query(
      `SELECT id FROM "Carts" LIMIT 1;`,
      { type: Sequelize.QueryTypes.SELECT }
    );

    if (catalogs.length === 0 || carts.length === 0) {
      console.warn("No Catalog or Cart found. Skipping CartItem seeder.");
      return;
    }

    await queryInterface.bulkInsert("CartItems", [
      {
        id: uuidv4(),
        catalogId: catalogs[0].id,
        price: 200,
        cartId: carts[0].id,
        quantity: 2,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("CartItems", null, {});
  },
};

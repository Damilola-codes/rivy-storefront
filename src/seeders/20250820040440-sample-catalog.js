'use strict';

/**
 * Seeder for Catalog table.
 * Inserting sample products for testing.
 *
 */
const {v4: uuidv4} = require('uuid')
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Catalogs', [
      {
        id: uuidv4(),
        name: 'Solar Panel 300W',
        description: 'High-efficiency solar panel for residential use.',
        category: 'Solar Panel',
        price: 120000.00,
        stock: 50,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: uuidv4(),
        name: 'Solar Inverter 5kW',
        description: 'Durable inverter for solar systems.',
        category: 'Inverter',
        price: 250000.00,
        stock: 20,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: uuidv4(),
        name: 'Solar Battery 200Ah',
        description: 'Deep-cycle battery for solar energy storage.',
        category: 'Battery',
        price: 180000.00,
        stock: 35,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Catalogs', null, {});
  }
};

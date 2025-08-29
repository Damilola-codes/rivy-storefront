'use strict';

module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert('Carts', [
      {
        id: '22222222-2222-2222-2222-222222222222',
        userId: '22222222-2222-2222-2222-222222222222',
        status: 'OPEN',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('Carts', {}, {});
  },
};

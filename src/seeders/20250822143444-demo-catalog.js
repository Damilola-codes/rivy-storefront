"use strict"

module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert("Catalogs", [
      {
        id: '11111111-1111-1111-1111-111111111111',
        name: "iPhone 15",
        description: "Latest Apple iPhone",
        price: 1200,
        category: "Electronics",
        stock: 15,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: '22222222-2222-2222-2222-222222222222',
        name: "Nike Air Max",
        description: "Comfortable sneakers",
        price: 150,
        category: "Shoes",
        stock: 50,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },
  async down(queryInterface) {
    await queryInterface.bulkDelete("Catalogs", {}, {});
  }
};

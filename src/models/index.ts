// import { Sequelize } from "sequelize-typescript";
// import {User} from './Users'
// import {LoanApplication} from "./LoanApplication";
// import { Cart } from "./Cart";
// import { CartItem } from "./CartItem";
// import { Catalog } from "../modules/catalog/catalog.model";

// Cart.hasMany(CartItem, { foreignKey: 'cartId', as: 'items' });
// CartItem.belongsTo(Cart, { foreignKey: 'cartId' });
// CartItem.belongsTo(Catalog, { foreignKey: 'catalogId', as: 'catalog' });

// export { Cart, CartItem, Catalog };
// const sequelize = new Sequelize({
//     dialect: "postgres",
//     host: "localhost",
//     password: "Rivystorefrontassessment",
//     database: "energystack_dev",
//     models: [User, LoanApplication],
//     logging: console.log
// })

// export const initDatabase = async () => {
//     try {
//         await sequelize.authenticate();
//         console.log("Database connected succesfully.")
//         await sequelize.sync({alter: true});
//         console.log("Datbase synced successfully")
//     }
//     catch (error){
//         console.error("Unaable to connect Datababse")
//     }
// }

// export default {sequelize}
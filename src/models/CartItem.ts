// src/models/CartItem.ts
import {
  Table,
  Column,
  Model,
  DataType,
  ForeignKey,
  BelongsTo,
} from "sequelize-typescript";
import { Cart } from "./Cart";
import { Catalog } from "../modules/catalog/catalog.model";

@Table({
  tableName: "CartItems",
  timestamps: true,
})
export class CartItem extends Model<CartItem> {
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
    primaryKey: true,
  })
  declare id: string;

  @ForeignKey(() => Cart)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  cartId!: string;

  @ForeignKey(() => Catalog)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  catalogId!: string;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    defaultValue: 1,
  })
  quantity!: number;

  @Column({
    type: DataType.DECIMAL(10, 2),
    allowNull: false,
  })
  price!: number;

  @BelongsTo(() => Cart)
  cart!: Cart;

  @BelongsTo(() => Catalog)
  catalog!: Catalog;
}

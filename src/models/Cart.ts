// src/models/Cart.ts
import {
  Table,
  Column,
  Model,
  DataType,
  ForeignKey,
  BelongsTo,
  HasMany,
  Default,
} from "sequelize-typescript";
import { User } from "./Users";
import { CartItem } from "./CartItem";

@Table({
  tableName: "Carts",
  timestamps: true,
})
export class Cart extends Model<Cart> {
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
    primaryKey: true,
  })
  declare id: string;

  @ForeignKey(() => User)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  userId!: string;

  @Column({
    type: DataType.DECIMAL(10, 2),
    defaultValue: 0.0,
  })
  totalPrice!: number;

  @Default("OPEN")
  @Column({
    type: DataType.ENUM("OPEN", "CHECKED_OUT"),
    allowNull: false,
  })
  status!: "OPEN" | "CHECKED_OUT";

  @BelongsTo(() => User)
  user!: User;

  @HasMany(() => CartItem, { as: 'cartItems', foreignKey: 'cartId' })
  items!: CartItem[];
}

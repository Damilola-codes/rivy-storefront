import {
  Table,
  Column,
  Model,
  PrimaryKey,
  Default,
  DataType,
  CreatedAt,
  UpdatedAt,
  HasMany,
  ForeignKey,
  AllowNull,
} from 'sequelize-typescript';
import OrderItem from './OrderItem';

export type OrderStatus = 'pending' | 'completed' | 'cancelled';

@Table({
  tableName: 'orders',
  timestamps: true,
})
export default class Order extends Model<Order> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @AllowNull(true)
  @Column(DataType.UUID)
  userId?: string; // optional if you have users

  @AllowNull(false)
  @Column(DataType.DECIMAL(10, 2))
  totalAmount!: number;

  @AllowNull(false)
  @Default(0)
  @Column(DataType.DECIMAL(10, 2))
  taxAmount!: number;

  @AllowNull(false)
  @Default('pending')
  @Column(DataType.ENUM('pending', 'completed', 'cancelled'))
  status!: OrderStatus;

  @HasMany(() => OrderItem, {as: 'orderItems', foreignKey: 'orderId'})
  items!: OrderItem[];

  @CreatedAt
  declare createdAt: Date;

  @UpdatedAt
  declare updatedAt: Date;
}

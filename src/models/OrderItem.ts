import {
  Table,
  Column,
  Model,
  PrimaryKey,
  Default,
  DataType,
  CreatedAt,
  UpdatedAt,
  ForeignKey,
  BelongsTo,
  AllowNull,
} from 'sequelize-typescript';
import Order from './Order';
// import { Catalog } from '../modules/catalog/catalog.model';

@Table({
  tableName: 'order_items',
  timestamps: true,
})
export default class OrderItem extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @AllowNull(false)
  @ForeignKey(() => Order)
  @Column(DataType.UUID)
  orderId!: string;

  @AllowNull(false)
  @ForeignKey(() => require('../modules/catalog/catalog.model').Catalog)
  @Column(DataType.UUID)
  catalogId!: string;

  @AllowNull(false)
  @Column(DataType.INTEGER)
  quantity!: number;

  @AllowNull(false)
  @Column(DataType.DECIMAL(10, 2))
  unitPrice!: number;

  @AllowNull(false)
  @Column(DataType.DECIMAL(10, 2))
  subtotal!: number;

  @BelongsTo(() => Order)
  order!: Order;

  
  @BelongsTo(() => require('../modules/catalog/catalog.model').Catalog)
  catalog!: any;

  @CreatedAt
  declare createdAt: Date;

  @UpdatedAt
  declare updatedAt: Date;
}

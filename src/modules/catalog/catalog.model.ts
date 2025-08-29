// models/Catalog.ts
import { Table, Column, Model, DataType, ForeignKey, HasMany, BelongsTo} from "sequelize-typescript";
import { User } from "../../models/Users";


@Table({
  tableName: "catalogs",
  timestamps: true,
})
export class Catalog extends Model{
  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  name!: string;

  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
    primaryKey: true,
  })
  declare id: string;

  @Column({
    type: DataType.TEXT,
    allowNull: true,
  })
  description!: string;

  @Column({
    type: DataType.FLOAT,
    allowNull: false,
  })
  price!: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: false
  })
  stock!: number;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  category!: string;

  // Foreign Key to User
  @ForeignKey(() => User)
  @Column({
    type: DataType.UUID,
    allowNull: false,
    references: {
      model: 'Users',
      key: 'id'
    },
    onUpdate: 'CASCADE',
    onDelete: 'NO ACTION'
  })
  userId!: string;

   @HasMany(() => require('../../models/OrderItem').default, { as: 'catalogOrderItems', foreignKey: 'catalogId' })
  orderItems!: any[];
  // Association: Catalog belongs to a User
  @BelongsTo(() => User)
  user!: User;
}

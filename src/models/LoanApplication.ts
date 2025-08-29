import { Table, Column, Model, DataType, ForeignKey, BelongsTo } from "sequelize-typescript";
import { User } from "./Users";

@Table({ tableName: "LoanApplications" })
export class LoanApplication extends Model{
  @Column({
    type: DataType.FLOAT,
    allowNull: false,
  })
  amount!: number;

@Column(DataType.INTEGER)
  term!: number;

  @Column({
    type: DataType.ENUM("pending", "approved", "rejected"),
    allowNull: false,
    defaultValue: "pending",
  })
  status!: "pending" | "approved" | "rejected";

  @ForeignKey(() => User)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  userId!: number;

  @BelongsTo(() => User)
  user!: User;
}

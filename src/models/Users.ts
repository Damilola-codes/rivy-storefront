// User.ts
import { Table, Column, Model, DataType, HasMany } from "sequelize-typescript";
import { LoanApplication } from "./LoanApplication";

@Table({ tableName: "Users" })
export class User extends Model {

  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
    primaryKey: true,
  })
 declare id: string;

  @Column({ type: DataType.STRING, allowNull: false })
  firstName!: string;

  @Column({ type: DataType.STRING, allowNull: false })
  lastName!: string;

  @Column({ type: DataType.STRING, allowNull: false, unique: true })
  email!: string;

  @Column({ type: DataType.STRING, allowNull: false })
  password!: string;

  @HasMany(() => LoanApplication)
  loanApplications!: LoanApplication[];
}

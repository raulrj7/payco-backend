import { Model, Column, Table, DataType, ForeignKey } from 'sequelize-typescript';
import { User } from './user.model';

@Table({ tableName: 'wallets', timestamps: true })
export class Wallet extends Model<Wallet> {


  @Column({ type: DataType.DECIMAL(10,2), allowNull: false, defaultValue: 0 })
  declare balance: string;


  @ForeignKey(() => User)
  @Column({ type: DataType.INTEGER, allowNull: false })
  declare userId: number;

  @Column({ type: DataType.DATE, allowNull: false })
  declare createdAt: Date;

  @Column({ type: DataType.DATE, allowNull: false })
  declare updatedAt: Date;
}

import { Model, Column, Table, DataType, ForeignKey, Unique } from 'sequelize-typescript';
import { User } from './user.model';

@Table({ tableName: 'payment_sessions', timestamps: true })
export class PaymentSession extends Model<PaymentSession> {

  @ForeignKey(() => User)
  @Column({ type: DataType.INTEGER, allowNull: false })
  declare userId: number;

  @Unique
  @Column({ type: DataType.STRING(36), allowNull: false })
  declare sessionId: string;

  @Column({ type: DataType.FLOAT, allowNull: false })
  declare amount: number;

  @Column({ type: DataType.STRING(6), allowNull: false })
  declare token: string;

  @Column({ type: DataType.BOOLEAN, allowNull: false, defaultValue: false })
  declare confirmed: boolean;

  @Column({ type: DataType.DATE, allowNull: false })
  declare createdAt: Date;

  @Column({ type: DataType.DATE, allowNull: false })
  declare updatedAt: Date;
}

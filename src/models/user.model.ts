import { Model, Column, Table, DataType, HasOne, HasMany } from 'sequelize-typescript';
import { Wallet } from './wallet.model';
import { PaymentSession } from './payment-session.model';

@Table({ tableName: 'users', timestamps: true })
export class User extends Model<User> {

  @Column({ type: DataType.STRING, allowNull: false, unique: true })
  declare document: string;

  @Column({ type: DataType.STRING, allowNull: false })
  declare names: string;

  @Column({ type: DataType.STRING, allowNull: false, unique: true, field: 'correo' })
  declare email: string;

  @Column({ type: DataType.STRING, allowNull: false })
  declare phone: string;

  @Column({ type: DataType.STRING, allowNull: false })
  declare password: string;

  @Column({ type: DataType.DATE, allowNull: false })
  declare createdAt: Date;

  @Column({ type: DataType.DATE, allowNull: false })
  declare updatedAt: Date;

  @HasOne(() => Wallet, 'userId')
  declare wallet: Wallet;

  @HasMany(() => PaymentSession, 'userId')
  declare paymentSessions: PaymentSession[];
}

import { SequelizeModuleOptions } from '@nestjs/sequelize';
import { User } from '../models/user.model';
import { Wallet } from '../models/wallet.model';
import { PaymentSession } from '../models/payment-session.model';

export const databaseConfig = async (): Promise<SequelizeModuleOptions> => ({
  dialect: 'postgres',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT) || 5432,
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  autoLoadModels: true,
  synchronize: true,
  models: [User, Wallet, PaymentSession],
  logging: false,
});

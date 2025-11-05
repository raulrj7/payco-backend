import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { User } from './user.model';
import { Wallet } from './wallet.model';
import { PaymentSession } from './payment-session.model';

@Module({
  imports: [SequelizeModule.forFeature([User, Wallet, PaymentSession])],
  exports: [SequelizeModule],
})
export class ModelsModule {}

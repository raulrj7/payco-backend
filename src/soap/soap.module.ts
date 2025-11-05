import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { SoapController } from './soap.controller';
import { SoapService } from './soap.service';
import { User } from '../models/user.model';
import { Wallet } from '../models/wallet.model';
import { PaymentSession } from '../models/payment-session.model';
import { MailService } from '../common/mail.service';

@Module({
  imports: [SequelizeModule.forFeature([User, Wallet, PaymentSession])],
  controllers: [SoapController],
  providers: [SoapService, MailService],
  exports: [SoapService],
})
export class SoapModule {}


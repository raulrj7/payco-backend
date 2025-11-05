import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Sequelize } from 'sequelize-typescript';
import { Transaction } from 'sequelize';
import { v4 as uuidv4 } from 'uuid';
import { User } from '../models/user.model';
import { Wallet } from '../models/wallet.model';
import { PaymentSession } from '../models/payment-session.model';
import { ok, fail } from '../common/response.util';
import { MailService } from '../common/mail.service';

@Injectable()
export class SoapService {
  private readonly logger = new Logger(SoapService.name);

  constructor(
    @InjectModel(User) private userModel: typeof User,
    @InjectModel(Wallet) private walletModel: typeof Wallet,
    @InjectModel(PaymentSession) private sessionModel: typeof PaymentSession,
    private sequelize: Sequelize,
    private mailService: MailService,
  ) {}

  async registerClient(payload: { document: string; names: string; email: string; phone: string }) {
    try {
      const { document, names, email, phone } = payload || {};
      if (!document || !names || !email || !phone) return fail('01', 'Campos requeridos faltantes');

      const exists = await this.userModel.findOne({ where: { document } });
      if (exists) return fail('02', 'Documento ya registrado');

      const randomPassword = Math.random().toString(36).slice(-8);

      const user = await this.userModel.create(
        { document, names, email, phone, password: randomPassword } as unknown as User,
      );

      await user.$create('wallet', { balance: 0 });

      return ok({
        user: {
          document: user.document,
          names: user.names,
          email: user.email,
          phone: user.phone,
          password: randomPassword,
        },
      });
    } catch (err: any) {
      this.logger.error(err);
      return fail('99', 'Error interno', { detail: err.message });
    }
  }

  async recharge(payload: { document: string; phone: string; amount: number }) {
    try {
      const { document, phone, amount } = payload || {};
      if (!document || !phone || amount == null) return fail('01', 'Campos requeridos faltantes');

      const user = await this.userModel.findOne({ where: { document } });
      if (!user || user.phone !== phone) return fail('02', 'Usuario no encontrado o teléfono no coincide');

      const t: Transaction = await this.sequelize.transaction();
      try {
        const wallet = await this.walletModel.findOne({
          where: { userId: user.id },
          transaction: t,
          lock: t.LOCK.UPDATE,
        });
        if (!wallet) { await t.rollback(); return fail('03', 'Wallet no encontrada'); }

        const currentBalance = parseFloat(wallet.balance as any);
        const newBalance = currentBalance + Number(amount);

        wallet.balance = newBalance.toFixed(2);
        await wallet.save({ transaction: t });

        await t.commit();

        return ok({ balance: newBalance.toFixed(2) });
      } catch (err) {
        await t.rollback();
        throw err;
      }
    } catch (err: any) {
      this.logger.error(err);
      return fail('99', 'Error interno', { detail: err.message });
    }
  }

  async buy(payload: { document: string; phone: string; amount: number }) {
    try {
      const { document, phone, amount } = payload || {};
      if (!document || !phone || amount == null) return fail('01', 'Campos requeridos faltantes');

      const user = await this.userModel.findOne({ where: { document } });
      if (!user || user.phone !== phone) return fail('02', 'Usuario no encontrado o teléfono no coincide');

      const wallet = await this.walletModel.findOne({ where: { userId: user.id } });
      if (!wallet) return fail('03', 'Wallet no encontrada');

      const walletBalance = parseFloat(wallet.balance as any);
      if (walletBalance < amount) return fail('04', 'Saldo insuficiente');

      const token = Math.floor(100000 + Math.random() * 900000).toString();
      const sessionId = uuidv4();

      const session = await this.sessionModel.create({
        userId: user.id,
        token,
        amount,
        confirmed: false,
        sessionId,
      } as unknown as PaymentSession);

      await this.mailService.sendMail(
        user.email,
        'Token de Confirmación Payco',
        `Tu token es ${token}. SessionId: ${sessionId}`,
      );

      this.logger.log(`Token (dev) para ${user.email}: ${token} (sessionId=${sessionId})`);

      return ok({ message: 'Token enviado', sessionId });
    } catch (err: any) {
      this.logger.error(err);
      return fail('99', 'Error interno', { detail: err.message });
    }
  }

  async confirmPayment(payload: { sessionId: string; token: string }) {
    try {
      const { sessionId, token } = payload || {};
      if (!sessionId || !token) return fail('01', 'Campos requeridos faltantes');

      const session = await this.sessionModel.findOne({ where: { sessionId } });
      if (!session) return fail('02', 'Session no encontrada');
      if (session.confirmed) return fail('03', 'Sesión ya confirmada');
      if (session.token !== token) return fail('04', 'Token inválido');

      const t: Transaction = await this.sequelize.transaction();
      try {
        const wallet = await this.walletModel.findOne({
          where: { userId: session.userId },
          transaction: t,
          lock: t.LOCK.UPDATE,
        });
        if (!wallet) { await t.rollback(); return fail('05', 'Wallet no encontrada'); }

        const walletBalance = parseFloat(wallet.balance as any);
        if (walletBalance < session.amount) { await t.rollback(); return fail('04', 'Saldo insuficiente'); }

        wallet.balance = (walletBalance - session.amount).toFixed(2);
        await wallet.save({ transaction: t });

        session.confirmed = true;
        await session.save({ transaction: t });

        await t.commit();

        return ok({ balance: wallet.balance });
      } catch (err) {
        await t.rollback();
        throw err;
      }
    } catch (err: any) {
      this.logger.error(err);
      return fail('99', 'Error interno', { detail: err.message });
    }
  }

  async getBalance(payload: { document: string; phone: string }) {
    try {
      const { document, phone } = payload || {};
      if (!document || !phone) return fail('01', 'Campos requeridos faltantes');

      const user = await this.userModel.findOne({ where: { document } });
      if (!user || user.phone !== phone) return fail('02', 'Usuario no encontrado o teléfono no coincide');

      const wallet = await this.walletModel.findOne({ where: { userId: user.id } });
      if (!wallet) return fail('03', 'Wallet no encontrada');

      return ok({ balance: wallet.balance });
    } catch (err: any) {
      this.logger.error(err);
      return fail('99', 'Error interno', { detail: err.message });
    }
  }
}

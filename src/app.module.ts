import { Module, MiddlewareConsumer } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { ConfigModule } from '@nestjs/config';
import { SoapModule } from './soap/soap.module';
import { AuthModule } from './auth/auth.module';
import { ModelsModule } from './models/models.module';
import { CommonModule } from './common/common.module';

import { databaseConfig } from './config/database.config';
import { LoggerMiddleware } from './common/middlewares/logger.middleware';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    SequelizeModule.forRootAsync({ useFactory: databaseConfig }),
    SoapModule,
    AuthModule,
    ModelsModule,
    CommonModule,
  ],
})
export class AppModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('*');
  }
}

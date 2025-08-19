import { Module } from '@nestjs/common';
import { ShareModule } from './helpers/shareModule';
import { UserServiceModule } from 'src/modules/user-service/user-service.module';
import { ConfigModule } from '@nestjs/config';
import { TransactionServiceModule } from 'src/modules/transaction-service/transaction-service.module';

@Module({
  imports: [
    ShareModule,
    UserServiceModule,
    ConfigModule.forRoot(),
    TransactionServiceModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}

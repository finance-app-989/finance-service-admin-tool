import { Module } from '@nestjs/common';
import { ShareModule } from 'src/helpers/shareModule';
import { ConfigModule } from '@nestjs/config';
import { TransactionServiceController } from 'src/modules/transaction-service/controller/transaction-service.controller';
import { TransactionService } from 'src/modules/transaction-service/services/transaction-service';

@Module({
  imports: [ShareModule, ConfigModule],
  controllers: [TransactionServiceController],
  providers: [TransactionService],
})
export class TransactionServiceModule {}

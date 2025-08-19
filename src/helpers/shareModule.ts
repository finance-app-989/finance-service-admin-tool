import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import {
  TransactionServiceProvider,
  UserServiceProvider,
} from 'src/config/provider';

@Module({
  imports: [ConfigModule],
  controllers: [],
  providers: [UserServiceProvider, TransactionServiceProvider],
  exports: [UserServiceProvider, TransactionServiceProvider],
})
export class ShareModule {}

import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import {
  TransactionServiceProvider,
  UserServiceProvider,
} from '@/config/provider';
import { ContextService } from '@/context';
import { ContextInterceptor } from '@/interceptor';
import { LoggerService } from '@/logger';

@Module({
  imports: [ConfigModule],
  controllers: [],
  providers: [
    UserServiceProvider,
    TransactionServiceProvider,
    ContextService,
    ContextInterceptor,
    LoggerService,
  ],
  exports: [
    UserServiceProvider,
    TransactionServiceProvider,
    ContextService,
    ContextInterceptor,
    LoggerService,
  ],
})
export class ShareModule {}

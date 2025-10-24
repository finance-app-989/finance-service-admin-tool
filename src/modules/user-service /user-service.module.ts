import { Module } from '@nestjs/common';
import { UserService } from './services/user-service.service';
import { UserServiceController } from './controller/user-service.controller';
import { ConfigModule } from '@nestjs/config';
import { ShareModule } from '@/helpers';

@Module({
  imports: [ShareModule, ConfigModule],
  controllers: [UserServiceController],
  providers: [UserService],
})
export class UserServiceModule {}

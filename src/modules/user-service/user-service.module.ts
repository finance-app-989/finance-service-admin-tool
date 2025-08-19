import { Module } from '@nestjs/common';
import { UserService } from './services/user-service';
import { UserServiceController } from './controller/user-service.controller';
import { ShareModule } from 'src/helpers/shareModule';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [ShareModule, ConfigModule],
  controllers: [UserServiceController],
  providers: [UserService],
})
export class UserServiceModule {}

import { Module } from '@nestjs/common';
import { JwtAuthGuard } from './jwt-auth.guard';
import { ShareModule } from './shareModule';
import { UserServiceModule } from '@/modules/user-service /user-service.module';

@Module({
  imports: [UserServiceModule, ShareModule],
  providers: [JwtAuthGuard],
  exports: [JwtAuthGuard],
})
export class AuthModule {}

import { Module } from '@nestjs/common';
import { ShareModule } from './helpers/shareModule';
import { ConfigModule } from '@nestjs/config';
import { UserServiceModule } from '@/modules/user-service /user-service.module';
import { CategoryModule } from '@/modules/category-service/category-service.module';

@Module({
  imports: [
    ShareModule,
    UserServiceModule,
    ConfigModule.forRoot(),
    CategoryModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}

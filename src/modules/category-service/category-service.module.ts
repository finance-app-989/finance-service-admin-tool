import { JwtAuthGuard, ShareModule } from "@/helpers";
import { CategoryController } from "@/modules/category-service/controller/category.controller";
import { CategoryService } from "@/modules/category-service/services/category.service";
import { UserService } from "@/modules/user-service /services/user-service.service";
import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";



@Module({
  imports: [ShareModule, ConfigModule],
  controllers: [CategoryController],
  providers: [CategoryService, JwtAuthGuard, UserService],
})
export class CategoryModule {}

import { ContextService, RequestContext } from '@/context';
import { LoggerService } from '@/logger';
import { CreateCategoryDto } from '@/modules/category-service/dto/createCategory.dto';
import { UpdateCategoryDto } from '@/modules/category-service/dto/updateCategory.dto';
import { Injectable, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';

const PREFIX =
  'finance-service-admin.finance-service-transaction.category-service';

@Injectable()
export class CategoryService {
  constructor(
    @Inject('TRANSACTION_SERVICE') private readonly client: ClientProxy,
    private readonly logger: LoggerService,
    private readonly contextService: ContextService,
  ) {}

  createCategory(
    createCategoryDto: CreateCategoryDto,
    context: RequestContext,
  ) {
    try {
      const payload = this.contextService.createMicroservicePayload(
        createCategoryDto,
        context,
      );

      return this.client.send(`${PREFIX}.create-category`, payload);
    } catch (error) {
      this.logger.error('Create category failed', error);
      throw error;
    }
  }

  updateCategory(
    updateCategoryDto: UpdateCategoryDto,
    context: RequestContext,
  ) {
    try {
      const payload = this.contextService.createMicroservicePayload(
        updateCategoryDto,
        context,
      );

      return this.client.send(`${PREFIX}.update-category`, payload);
    } catch (error) {
      this.logger.error('Update category failed', error);
      throw error;
    }
  }

  findAllCategories(context: RequestContext) {
    try {
      const payload = this.contextService.createMicroservicePayload(
        { userId: context.userId },
        context,
      );

      return this.client.send(`${PREFIX}.find-all-categories`, payload);
    } catch (error) {
      this.logger.error('Find all categories failed', error);
      throw error;
    }
  }

  findCategoryById(id: string, context: RequestContext) {
    try {
      const payload = this.contextService.createMicroservicePayload(
        { id },
        context,
      );

      return this.client.send(`${PREFIX}.find-category-by-id`, payload);
    } catch (error) {
      this.logger.error('Find category by ID failed', error);
      throw error;
    }
  }

  deleteCategory(id: string, context: RequestContext) {
    try {
      const payload = this.contextService.createMicroservicePayload(
        { id, userId: context.userId },
        context,
      );

      return this.client.send(`${PREFIX}.delete-category`, payload);
    } catch (error) {
      this.logger.error('Delete category by ID failed', error);
      throw error;
    }
  }
}


import type { RequestContext } from '@/context';
import { ApiUserHeader, Context, RequireRoles } from '@/decorator';
import { JwtAuthGuard, Roles } from '@/helpers';
import { LoggerService } from '@/logger';
import { CreateCategoryDto } from '@/modules/category-service/dto/createCategory.dto';
import { UpdateCategoryDto } from '@/modules/category-service/dto/updateCategory.dto';
import { CategoryService } from '@/modules/category-service/services/category.service';
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBody,
  ApiBearerAuth,
} from '@nestjs/swagger';


@ApiTags('category')
@Controller('category')
@ApiBearerAuth()
@ApiUserHeader()
@UseGuards(JwtAuthGuard)
@RequireRoles(Roles.ADMIN)
export class CategoryController {
  constructor(
    private readonly CategoryService: CategoryService,
    private readonly logger: LoggerService,
  ) {}

  @Post('create-category')
  @ApiOperation({ summary: 'Create a new category' })
  @ApiResponse({ status: 201, description: 'Returns the created category' })
  @ApiBody({
    type: CreateCategoryDto,
    description: 'Create category data',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  createCategory(
    @Body() createCategoryDto: CreateCategoryDto,
    @Context() context: RequestContext,
  ) {
    this.logger.log(
      `Processing create category request for: ${createCategoryDto.userId}.
      )}`,
      'CategoryController',
    );

    return this.CategoryService.createCategory(createCategoryDto, context);
  }

  @Put('update-category')
  @ApiOperation({ summary: 'Update a category' })
  @ApiResponse({ status: 200, description: 'Returns the updated category' })
  @ApiBody({
    type: UpdateCategoryDto,
    description: 'Update category data',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  updateCategory(
    @Body() updateCategoryDto: UpdateCategoryDto,
    @Context() context: RequestContext,
  ) {
    this.logger.log(
      `Processing update category request for: ${updateCategoryDto.userId}.
      )}`,
      'categoryController',
    );

    return this.CategoryService.updateCategory(updateCategoryDto, context);
  }

  @Get('/')
  @ApiOperation({ summary: 'Get all categories for the authenticated user' })
  @ApiResponse({
    status: 200,
    description: 'Categories retrieved successfully',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  findAllCategories(@Context() context: RequestContext) {
    if (!context.userId) {
      throw new Error('User ID not found in context');
    }
    return this.CategoryService.findAllCategories(context);
  }

  @Get('/:id')
  @ApiOperation({ summary: 'Get a specific category by ID' })
  @ApiResponse({
    status: 200,
    description: 'Category retrieved successfully',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  @ApiResponse({ status: 404, description: 'Category not found' })
  findCategoryById(
    @Param('id') id: string,
    @Context() context: RequestContext,
  ) {
    if (!context.userId) {
      throw new Error('User ID not found in context');
    }
    return this.CategoryService.findCategoryById(id, context);
  }

  @Delete('/:id')
  @ApiOperation({ summary: 'Delete a specific category by ID' })
  @ApiResponse({
    status: 200,
    description: 'Category deleted successfully',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  @ApiResponse({ status: 404, description: 'Category not found' })
  deleteACategory(@Param('id') id: string, @Context() context: RequestContext) {
    if (!context.userId) {
      throw new Error('User ID not found in context');
    }
    return this.CategoryService.deleteCategory(id, context);
  }
}

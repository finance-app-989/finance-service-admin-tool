import { Type } from 'class-transformer';
import {
  IsEnum,
  IsNotEmpty,
  IsObject,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { TransactionType } from '@/interfaces/enum';
import { IconDto } from '@/modules/category-service/dto/createCategory.dto';

export class UpdateCategoryDto {
  @ApiProperty({
    description: 'ID của Category cần cập nhật',
    example: 'ckx93kaf70008skf93asdj2',
  })
  @IsString()
  @IsNotEmpty()
  id: string;

  @ApiProperty({
    description: 'User ID để đảm bảo user chỉ được sửa category của họ',
    example: 'ckx93kaf70008skf93asdj2',
  })
  @IsString()
  @IsNotEmpty()
  userId: string;

  @ApiProperty({
    description: 'Tên category mới (optional)',
    example: 'Ăn uống - Nhà hàng',
    required: false,
  })
  @IsString()
  @IsOptional()
  title?: string;

  @ApiProperty({
    description: 'Icon hiển thị (optional)',
    required: false,
    example: {
      iconName: 'mdi-silverware-fork-knife',
      color: '#4CAF50',
    },
  })
  @IsOptional()
  @IsObject()
  @ValidateNested()
  @Type(() => IconDto)
  icon?: IconDto;

  @ApiProperty({
    description: 'Loại transaction (optional)',
    enum: TransactionType,
    example: TransactionType.OUTCOME,
    required: false,
  })
  @IsEnum(TransactionType)
  @IsOptional()
  transactionType?: TransactionType;
}

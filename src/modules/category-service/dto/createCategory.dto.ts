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

export class IconDto {
  @ApiProperty({
    description: 'Tên icon hiển thị trên FE (ví dụ dùng Material Design Icon)',
    example: 'mdi-food',
    required: false,
  })
  @IsString()
  @IsOptional()
  iconName?: string;

  @ApiProperty({
    description: 'Màu cho icon dưới dạng HEX',
    example: '#FF9800',
    required: false,
  })
  @IsString()
  @IsOptional()
  color?: string;
}

export class CreateCategoryDto {
  @ApiProperty({
    description: 'ID của User',
    example: 'ckx93kaf70008skf93asdj2',
  })
  @IsString()
  @IsNotEmpty()
  userId: string;

  @ApiProperty({
    description: 'Tên category',
    example: 'Thực phẩm',
  })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({
    description: 'Icon hiển thị cho category',
    required: false,
    example: {
      iconName: 'mdi-food',
      color: '#FF9800',
    },
  })
  @IsOptional()
  @IsObject()
  @ValidateNested()
  @Type(() => IconDto)
  icon?: IconDto;

  @ApiProperty({
    description: 'Loại transaction',
    example: TransactionType.OUTCOME,
    enum: TransactionType,
    default: TransactionType.OUTCOME,
  })
  @IsEnum(TransactionType)
  transactionType: TransactionType = TransactionType.OUTCOME;
}

import { IsString, IsNumber, IsOptional } from 'class-validator';

export class CreateIncomeDto {
  @IsString()
  userId: string;

  @IsNumber()
  income: number;

  @IsOptional()
  @IsString()
  currency?: string;
}

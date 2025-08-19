import { Body, Controller, Post } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';
import { CreateIncomeDto } from 'src/modules/transaction-service/dto/create-income.dto';
import { TransactionService } from 'src/modules/transaction-service/services/transaction-service';

@ApiTags('transaction')
@Controller('transaction')
export class TransactionServiceController {
  constructor(private readonly transactionService: TransactionService) {}

  @Post('create-income')
  @ApiOperation({ summary: 'Create a new income' })
  @ApiResponse({ status: 201, description: 'Returns the created income' })
  @ApiBody({ type: CreateIncomeDto, description: 'Create income data' })
  createIncome(@Body() createIncomeDto: CreateIncomeDto) {
    return this.transactionService.createIncome(createIncomeDto);
  }
}

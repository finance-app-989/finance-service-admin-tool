import { Injectable, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { CreateIncomeDto } from 'src/modules/transaction-service/dto/create-income.dto';

@Injectable()
export class TransactionService {
  constructor(
    @Inject('TRANSACTION_SERVICE') private readonly client: ClientProxy,
  ) {}

  createIncome(createIncomeDto: CreateIncomeDto) { // Create income
    return this.client.send(
      'finance-service-facade.finance-service-transaction.transaction-service.createIncome',
      createIncomeDto,
    );
  }
}

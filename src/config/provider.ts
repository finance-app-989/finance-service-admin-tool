import { ConfigService } from '@nestjs/config';
import { ClientProxyFactory, Transport } from '@nestjs/microservices';

export const UserServiceProvider = {
  provide: 'USER_SERVICE',
  useFactory: (configService: ConfigService) => {
    const natsUrl = configService.get<string>('NATS_URL');
    if (!natsUrl) {
      throw new Error('NATS_URL is not set');
    }
    return ClientProxyFactory.create({
      transport: Transport.NATS,
      options: {
        servers: [natsUrl],
      },
    });
  },
  inject: [ConfigService],
};

export const TransactionServiceProvider = {
  provide: 'TRANSACTION_SERVICE',
  useFactory: (configService: ConfigService) => {
    const natsUrl = configService.get<string>('NATS_URL');
    if (!natsUrl) {
      throw new Error('NATS_URL is not set');
    }
    return ClientProxyFactory.create({
      transport: Transport.NATS,
      options: {
        servers: [natsUrl],
      },
    });
  },
  inject: [ConfigService],
};

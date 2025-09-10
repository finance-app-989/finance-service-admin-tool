import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Transport } from '@nestjs/microservices';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule); // Create the NestJS application instance
  console.log(`🚀 Application is starting...`);
  app.enableCors({ 
    origin: true,
    credentials: true,
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  app.setGlobalPrefix('api/v1');

  const config = new DocumentBuilder()
    .setTitle('Finance Service Admin Tool API')
    .setDescription('API Gateway for Finance Admin Tool')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('explorer', app, document);

  const natsUrl = process.env.NATS_URL;
   console.log(
    `🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀`, natsUrl
  );

  if (!natsUrl) {
    throw new Error('NATS_URL is not set');
  }

  app.connectMicroservice({
    transport: Transport.NATS,
    options: {
      servers: [natsUrl],
    },
  });

  await app.startAllMicroservices();

  const port = process.env.PORT;
  if (!port) {
    throw new Error('PORT is not set');
  }
  await app.listen(port);

  console.log(
    `🚀 Facade Service HTTP API is running on: http://localhost:${port}`,
  );
  console.log(
    `📡 Facade Service Microservice is connected to NATS at: ${natsUrl}`,
  );
  console.log(`📚 API Documentation: http://localhost:${port}/explorer`);
  console.log(`🔗 API Base URL: http://localhost:${port}/api/v1`);
}
bootstrap();

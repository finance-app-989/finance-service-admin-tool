import { applyDecorators } from '@nestjs/common';
import { ApiHeader } from '@nestjs/swagger';

export const ApiUserHeader = () =>
  applyDecorators(
    ApiHeader({
      name: 'x-user-id',
      description: 'User ID for authentication',
      example: '1',
      required: true,
    }),
  );

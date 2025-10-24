import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { RequestContext } from '@/context';
import { v4 as uuidv4 } from 'uuid';

declare global {
  namespace Express {
    interface Request {
      context?: RequestContext;
    }
  }
}

export const Context = createParamDecorator(
  (data: unknown, ctx: ExecutionContext): RequestContext => {
    const request = ctx.switchToHttp().getRequest();

    if (request.context) {
      return request.context;
    }

    const requestId = request.headers['x-request-id'] || uuidv4();

    const context: RequestContext = {
      requestId,
      userId: request.user?.id || request.headers['x-user-id'],
      email: request.user?.email || request.headers['x-user-email'],
      role: request.user?.role || request.headers['x-user-role'],
    };

    request.context = context;
    return context;
  },
);

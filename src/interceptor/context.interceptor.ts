import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { RequestContext } from '@/context';
import { LoggerService } from '@/logger';

declare global {
  namespace Express {
    interface Request {
      context?: RequestContext;
    }
  }
}

@Injectable()
export class ContextInterceptor implements NestInterceptor {
  constructor(private readonly logger: LoggerService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    let contextData: RequestContext = request.context;

    if (!contextData) {
      contextData = {
        requestId: request.headers['x-request-id'] || `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        userId: request.headers['x-user-id'],
        email: request.headers['x-user-email'],
        role: request.headers['x-user-role'],
      };
      request.context = contextData;
    } else {
      request.headers['x-request-id'] = contextData.requestId;
      if (contextData.userId) {
        request.headers['x-user-id'] = contextData.userId;
      }
      if (contextData.email) {
        request.headers['x-user-email'] = contextData.email;
      }
      if (contextData.role) {
        request.headers['x-user-role'] = contextData.role;
      }
    }

    return next.handle().pipe(
      tap(() => {
        this.logger.log(
          `[${contextData?.requestId || 'unknown'}] Request completed`,
          'ContextInterceptor',
        );
      }),
    );
  }
}

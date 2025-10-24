import { Injectable } from '@nestjs/common';
import { RequestContext } from './context.interface';

@Injectable()
export class ContextService {
  createMicroservicePayload(data: any, context: RequestContext) {
    return {
      ...data,
      context: {
        requestId: context.requestId,
        userId: context.userId,
        email: context.email,
        role: context.role,
      },
    };
  }

  extractContextFromPayload(payload: any): RequestContext {
    if (payload && typeof payload === 'object' && payload.context) {
      return payload.context;
    }

    return {
      requestId: payload?.requestId || 'unknown',
      userId: payload?.userId,
      email: payload?.email,
      role: payload?.role,
    };
  }

  extractDataFromPayload(payload: any): any {
    if (payload && typeof payload === 'object' && payload.context) {
      const { context: _context, ...data } = payload;
      return data;
    }
    return payload;
  }
}

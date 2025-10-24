import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { RequestContext } from '@/context';
import { v4 as uuidv4 } from 'uuid';

declare global {
  namespace Express {
    interface Request {
      context?: RequestContext;
    }
  }
}

@Injectable()
export class ContextMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const requestId = (req.headers['x-request-id'] as string) || uuidv4();

    const context: RequestContext = {
      requestId,
      userId: req.headers['x-user-id'] as string,
      email: req.headers['x-user-email'] as string,
      role: req.headers['x-user-role'] as string,
    };

    req.context = context;

    res.setHeader('x-request-id', requestId);

    next();
  }
}

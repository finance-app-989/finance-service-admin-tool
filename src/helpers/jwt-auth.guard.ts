import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { firstValueFrom } from 'rxjs';
import { ROLES_KEY } from '@/decorator/roles.decorator';
import { Roles } from './roles.enum';
import { ContextService, RequestContext } from '@/context';
import { LoggerService } from '@/logger';
import { UserService } from '@/modules/user-service /services/user-service.service';
import { VerifyTokenResponse } from '@/modules/user-service /interfaces/verify-token.interface';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private readonly userService: UserService,
    private readonly reflector: Reflector,
    private readonly contextService: ContextService,
    private readonly logger: LoggerService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const token = this.extractTokenFromHeader(request);

    if (!token) {
      throw new UnauthorizedException('Token not found');
    }

    const userId = request.headers['x-user-id'];
    if (!userId) {
      throw new UnauthorizedException('User ID not found in header');
    }
    
    try {
      const userInfo = await this.verifyTokenWithUserService(token, userId);
      

      if (!userInfo || !userInfo.isValid) {
        throw new UnauthorizedException('Invalid token');
      }

      const contextData: RequestContext = {
        requestId: request.headers['x-request-id'] || this.generateRequestId(),
        userId: userInfo.userId,
        email: userInfo.email,
        role: userInfo.role,
      };

      request.context = contextData;
      request.user = {
        id: userInfo.userId,
        email: userInfo.email,
        role: userInfo.role,
      };

      const requiredRoles = this.reflector.getAllAndOverride<Roles[]>(
        ROLES_KEY,
        [context.getHandler(), context.getClass()],
      );
      if (requiredRoles && requiredRoles.length > 0) {
        if (!requiredRoles.includes(userInfo.role as Roles)) {
          throw new ForbiddenException('Insufficient permissions');
        }
      }

      return true;
    } catch (error) {
      this.logger.error('JWT authentication failed', error);
      if (
        error instanceof UnauthorizedException ||
        error instanceof ForbiddenException
      ) {
        throw error;
      }
      throw new UnauthorizedException('Authentication failed');
    }
  }

  private extractTokenFromHeader(request: any): string | undefined {
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    return type === 'Bearer' ? token : undefined;
  }

  private async verifyTokenWithUserService(
    token: string,
    userId: string,
  ): Promise<VerifyTokenResponse> {
    const response = await firstValueFrom(
      this.userService.verifyToken(token, userId),
    );

    return response;
  }

  private generateRequestId(): string {
    return `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
}

import { Injectable, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { ContextService, type RequestContext } from '@/context';
import { LoggerService } from '@/logger';
import { VerifyTokenRequest } from '../interfaces/verify-token.interface';
import { RegisterUserDto } from '@/modules/user-service /dto/registerUser.dto';
import { LoginUserDto } from '@/modules/user-service /dto/loginUser.dto';
import { FindAllUsersDto } from '@/modules/user-service /dto/findAllUser.dto';

const PREFIX = 'finance-service-admin.finance-service-user.user-service';

@Injectable()
export class UserService {
  constructor(
    @Inject('USER_SERVICE') private readonly client: ClientProxy,
    private readonly contextService: ContextService,
    private readonly logger: LoggerService,
  ) {}

  register(registerUserDto: RegisterUserDto, context: RequestContext) {
    const payload = this.contextService.createMicroservicePayload(
      registerUserDto,
      context,
    );
    return this.client.send(`${PREFIX}.register`, payload);
  }

  login(loginUserDto: LoginUserDto, context: RequestContext) {
    const payload = this.contextService.createMicroservicePayload(
      loginUserDto,
      context,
    );
    return this.client.send(`${PREFIX}.login`, payload);
  }

  confirmEmail(email: string, code: string) {
    const payload = { email, code };
    return this.client.send(`${PREFIX}.confirm-email`, payload);
  }

  resendCode(email: string) {
    const payload = { email };
    return this.client.send(`${PREFIX}.resend-code`, payload);
  }

  forgotPassword(email: string, context: RequestContext) {
    const payload = this.contextService.createMicroservicePayload(
      { email },
      context,
    );
    return this.client.send(`${PREFIX}.forgot-password`, payload);
  }

  verifyResetCode(email: string, code: string, context: RequestContext) {
    const payload = this.contextService.createMicroservicePayload(
      { email, code },
      context,
    );
    return this.client.send(`${PREFIX}.verify-reset-code`, payload);
  }

  resetPassword(email: string, newPassword: string, context: RequestContext) {
    const payload = this.contextService.createMicroservicePayload(
      { email, newPassword },
      context,
    );
    return this.client.send(`${PREFIX}.reset-password`, payload);
  }

  verifyToken(token: string, userId: string) {
    const payload: VerifyTokenRequest = { token, userId };
    return this.client.send(`${PREFIX}.verify-token`, payload);
  }

  findAllUsers(findAllUsersDto: FindAllUsersDto, context: RequestContext) {
    const payload = this.contextService.createMicroservicePayload(
      findAllUsersDto,
      context,
    );
    return this.client.send(`${PREFIX}.find-all-users`, payload);
  }
}

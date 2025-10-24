import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBody,
  ApiQuery,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { UserService } from '../services/user-service.service';
import { LoggerService } from '@/logger';
import { LoginUserDto } from '@/modules/user-service /dto/loginUser.dto';
import type { RequestContext } from '@/context';
import { ApiUserHeader, Context, RequireRoles } from '@/decorator';
import { FindAllUsersDto } from '@/modules/user-service /dto/findAllUser.dto';
import { JwtAuthGuard, Roles } from '@/helpers';


@ApiTags('user')
@Controller('user')
export class UserServiceController {
  constructor(
    private readonly userService: UserService,
    private readonly logger: LoggerService,
  ) {}


  @Post('login')
  @ApiOperation({ summary: 'Login user' })
  @ApiResponse({
    status: 200,
    description: 'Returns access token on successful login',
  })
  @ApiBody({ type: LoginUserDto, description: 'Login user credentials' })
  login(
    @Body() loginUserDto: LoginUserDto,
    @Context() context: RequestContext,
  ) {
    this.logger.log(
      `[${context.requestId}] Processing login request for: ${loginUserDto.email}`,
      'UserController',
    );
    return this.userService.login(loginUserDto, context);
  }

  // @Post('forgot-password')
  // @ApiOperation({ summary: 'Send reset password code' })
  // @ApiResponse({ status: 200, description: 'Returns success message' })
  // @ApiBody({ type: ForgotPasswordDto, description: 'Forgot password data' })
  // forgotPassword(
  //   @Body() forgotPasswordDto: ForgotPasswordDto,
  //   @Context() context: RequestContext,
  // ) {
  //   this.logger.log(
  //     `[${context.requestId}] Processing forgot password request for: ${forgotPasswordDto.email}`,
  //     'UserController',
  //   );
  //   return this.userService.forgotPassword(forgotPasswordDto.email, context);
  // }

  // @Post('verify-reset-code')
  // @ApiOperation({ summary: 'Verify reset password code' })
  // @ApiResponse({ status: 200, description: 'Returns success message' })
  // @ApiBody({ type: VerifyResetCodeDto, description: 'Verify reset code data' })
  // verifyResetCode(
  //   @Body() verifyResetCodeDto: VerifyResetCodeDto,
  //   @Context() context: RequestContext,
  // ) {
  //   this.logger.log(
  //     `[${context.requestId}] Processing verify reset code request for: ${verifyResetCodeDto.email}`,
  //     'UserController',
  //   );
  //   return this.userService.verifyResetCode(
  //     verifyResetCodeDto.email,
  //     verifyResetCodeDto.code,
  //     context,
  //   );
  // }

  // @Post('reset-password')
  // @ApiOperation({ summary: 'Reset password' })
  // @ApiResponse({ status: 200, description: 'Returns success message' })
  // @ApiBody({ type: ResetPasswordDto, description: 'Reset password data' })
  // resetPassword(
  //   @Body() resetPasswordDto: ResetPasswordDto,
  //   @Context() context: RequestContext,
  // ) {
  //   this.logger.log(
  //     `[${context.requestId}] Processing reset password request for: ${resetPasswordDto.email}`,
  //     'UserController',
  //   );
  //   return this.userService.resetPassword(
  //     resetPasswordDto.email,
  //     resetPasswordDto.newPassword,
  //     context,
  //   );
  // }

  @Get('find-all-users')
  @ApiOperation({ summary: 'Find all users' })
  @ApiResponse({ status: 200, description: 'Returns list of users' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'perPage', required: false, type: Number })
  @ApiQuery({ name: 'search', required: false, type: String })
  @ApiQuery({ name: 'isActive', required: false, type: Boolean })
  @ApiQuery({ name: 'role', required: false, type: String })
  findAllUsers(
    @Query() query: FindAllUsersDto,
    @Context() context: RequestContext,
  ) {
    this.logger.log(
      `[${context.requestId}] Processing find all users request.`,
      'UserController',
    );
    return this.userService.findAllUsers(query, context);
  }
}

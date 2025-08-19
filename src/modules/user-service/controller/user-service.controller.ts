import { Body, Controller, Post, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';
import { UserService } from '../services/user-service';
import { RegisterUserDto } from 'src/modules/user-service/dto/register-user.dto';
import { LoginUserDto } from 'src/modules/user-service/dto/login-user.dto';

@ApiTags('user')
@Controller('user')
export class UserServiceController {
  constructor(private readonly userService: UserService) {}

  @Get('hello')
  @ApiOperation({ summary: 'Get hello message' })
  @ApiResponse({ status: 200, description: 'Returns hello message' })
  hello() {
    return this.userService.hello();
  }

  @Get('hello2')
  @ApiOperation({ summary: 'Get hello message' })
  @ApiResponse({ status: 200, description: 'Returns hello message' })
  hello2() {
    return 'hello2';
  }

  @Get('hello3')
  @ApiOperation({ summary: 'Get hello message' })
  @ApiResponse({ status: 200, description: 'Returns hello message' })
  hello3() {
    return 'hello3';
  }

  @Post('register')
  @ApiOperation({ summary: 'Register a new user' })
  @ApiResponse({ status: 201, description: 'Returns the registered user' })
  @ApiBody({ type: RegisterUserDto, description: 'Register user data' })
  register(@Body() registerUserDto: RegisterUserDto) {
    return this.userService.register(registerUserDto);
  }

  @Post('login')
  @ApiOperation({ summary: 'Login user' })
  @ApiResponse({ status: 200, description: 'Returns access token on successful login' })
  @ApiBody({ type: LoginUserDto, description: 'Login user credentials' })
  login(@Body() loginUserDto: LoginUserDto) {
    return this.userService.login(loginUserDto);
  }
}

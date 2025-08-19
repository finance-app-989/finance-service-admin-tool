import { Injectable, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { RegisterUserDto } from 'src/modules/user-service/dto/register-user.dto';
import { LoginUserDto } from 'src/modules/user-service/dto/login-user.dto';

@Injectable()
export class UserService {
  constructor(@Inject('USER_SERVICE') private readonly client: ClientProxy) {}

  hello() {
    return this.client.send(
      'finance-service-facade.finance-service-user.user-service.hello',
      {
        username: 'John Doe',
        email: 'john.doe@example.com',
        password: 'password',
      },
    );
  }

  register(registerUserDto: RegisterUserDto) {
    return this.client.send(
      'finance-service-facade.finance-service-user.user-service.register',
      registerUserDto,
    );
  }

  login(loginUserDto: LoginUserDto) {
    return this.client.send(
      'finance-service-facade.finance-service-user.user-service.login',
      loginUserDto,
    );
  }
}

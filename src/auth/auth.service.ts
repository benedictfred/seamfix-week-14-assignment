import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { ChangeUserPasswordDto } from './dto/user.dto.js';

interface User {
  userName: string;
  email: string;
  password: string;
}

@Injectable()
export class AuthService {
  private fakeUsers: User[] = [
    {
      userName: 'Tijani Oluwagbenga Miracle',
      email: 'tijanioluwagbengamiracle@gmail.com',
      password: '123456',
    },
    {
      userName: 'Adaeze Chioma Okafor',
      email: 'adaeze.okafor@example.com',
      password: 'password1',
    },
    {
      userName: 'Emeka Johnson Bello',
      email: 'emeka.bello@example.com',
      password: 'secret123',
    },
    {
      userName: 'Funke Aisha Adeyemi',
      email: 'funke.adeyemi@example.com',
      password: 'qwerty789',
    },
  ];

  changePassword({ email, oldPassword, newPassword }: ChangeUserPasswordDto) {
    const user = this.fakeUsers.find(
      (u) => u.email.toLowerCase() === email.toLowerCase(),
    );

    if (!user) {
      throw new HttpException(
        `User with email ${email} not found`,
        HttpStatus.NOT_FOUND,
      );
    }

    if (user.password !== oldPassword) {
      throw new HttpException(
        'Old password is incorrect',
        HttpStatus.BAD_REQUEST,
      );
    }

    user.password = newPassword;

    return {
      statusCode: HttpStatus.OK,
      message: 'Password changed successfully',
    };
  }
}

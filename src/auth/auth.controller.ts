import { Body, Controller, HttpCode, HttpStatus, Patch } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { ChangeUserPasswordDto } from './dto/user.dto.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Patch('change-password')
  @HttpCode(HttpStatus.OK)
  changePassword(@Body() dto: ChangeUserPasswordDto) {
    return this.authService.changePassword(dto);
  }
}

import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class ChangeUserPasswordDto {
  @IsEmail({}, { message: 'email must be a valid email address' })
  email!: string;

  @IsString()
  @IsNotEmpty({ message: 'oldPassword is required' })
  oldPassword!: string;

  @IsString()
  @IsNotEmpty({ message: 'newPassword is required' })
  newPassword!: string;
}

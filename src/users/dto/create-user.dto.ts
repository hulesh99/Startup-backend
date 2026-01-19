import { IsEmail, IsString, MinLength } from 'class-validator';

export class CreateUserDto {
  id: number;

  @IsEmail()
  email: string;

  @IsString()
  @MinLength(6)
  password: string;
}

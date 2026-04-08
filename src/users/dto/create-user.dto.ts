import { IsEmail, IsOptional, IsString, MinLength,IsDateString } from 'class-validator';

export class CreateUserDto {
  @IsEmail()
  @IsOptional()
  email: string;

  @IsString()
  @MinLength(10)
  phone: string;

  @IsString()
  firstName: string;

  @IsString()
  lastName: string;

  @IsString()
  gender: string;

  @IsDateString()
  @MinLength(8)
  dob: string;
}

import { IsString } from 'class-validator';

export class OtpLoginDto {
    @IsString()
    idToken: string;
}

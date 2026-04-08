import { Controller,Post,Body } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { OtpLoginDto } from './dtos/otp-login.dto.js';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    @Post('otp-login')
    otpLogin(@Body() dto: OtpLoginDto) {
        return this.authService.loginWithOtp(dto.idToken);
    }
}

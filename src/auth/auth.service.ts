import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { FirebaseService } from '../firebase/firebase.service.js';
import { CreateUserDto } from '../users/dto/create-user.dto.js';

@Injectable()
export class AuthService {
    private users: CreateUserDto[] = []; // temp in-memory (DB later)

    constructor(
        private jwtService: JwtService,
        private firebaseService: FirebaseService
    )
    {}

    async loginWithOtp(idToken: string) {
        const decoded = await this.firebaseService.verifyIdToken(idToken);

        const payload = {
            uid: decoded.uid,
            phone: decoded.phone_number,
        };

        return {
            access_token: this.jwtService.sign(payload),
        };
    }
}

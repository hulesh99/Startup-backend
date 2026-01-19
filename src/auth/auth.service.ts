import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import {CreateUserDto} from "../users/dto/create-user.dto";

@Injectable()
export class AuthService {
    private users: CreateUserDto[] = []; // temp in-memory (DB later)

    constructor(private jwtService: JwtService) {}

    async register(email: string, password: string) {
        const hashedPassword = await bcrypt.hash(password, 10);

        const user = {
            id: this.users.length + 1,
            email,
            password: hashedPassword,
        };

        this.users.push(user);

        return { message: 'User registered successfully' };
    }

    async login(email: string, password: string) {
        const user = this.users.find((u) => u.email === email);

        if (!user) {
            throw new UnauthorizedException('Invalid credentials');
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            throw new UnauthorizedException('Invalid credentials');
        }

        const payload = { sub: user.id, email: user.email };

        return {
            access_token: this.jwtService.sign(payload),
        };
    }
}

import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';

@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();

    const token = request.headers['authorization'];

    if (!token) {
      throw new UnauthorizedException('Missing auth token');
    }

    // TODO (later): validate Firebase token or JWT here

    return true; // allow request
  }
}

import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Response } from 'express';

// Color codes for pretty logs
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
};

@Injectable()
export class TimingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const now = Date.now();

    const request = context.switchToHttp().getRequest();
    const response: Response = context.switchToHttp().getResponse();

    const method = request.method;
    const url = request.originalUrl;

    return next.handle().pipe(
      tap(() => {
        const time = Date.now() - now;
        const statusCode = response.statusCode;

        // color based on speed
        let color = colors.green;
        if (time > 300) color = colors.yellow;
        if (time > 1000) color = colors.red;

        console.log(
          `${color}[${method}] ${url} | Status: ${statusCode} | Time: ${time}ms${colors.reset}`
        );

        // Optional slow warning
        if (time > 1000) {
          console.warn(
            `${colors.red}⚠️  Slow Endpoint Detected: ${method} ${url} took ${time}ms${colors.reset}`
          );
        }
      }),
    );
  }
}

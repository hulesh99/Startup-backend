import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
     const ip =
           req.headers['x-forwarded-for'] || // if behind proxy (e.g. Cloudflare)
           req.socket.remoteAddress;         // fallback local IP

         const userAgent = req.headers['user-agent'] || 'Unknown';

         console.log(
           `[${req.method}] ${req.originalUrl} | IP: ${ip} | User-Agent: ${userAgent}`
         );
      next();
    }
}

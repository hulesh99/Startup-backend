import { MiddlewareConsumer,  Module, NestModule } from '@nestjs/common';
import { HealthModule } from './health/health.module.js';
import { UsersModule } from './users/users.module.js';
import { CarModule } from './car/car.module.js';
import { AuthModule } from './auth/auth.module.js';
import { FirebaseModule } from './firebase/firebase.module.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { LoggerMiddleware } from './logger/logger.middleware.js';

@Module({
  imports: [HealthModule, UsersModule, CarModule, AuthModule, FirebaseModule, PrismaModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule {
    configure(consumer: MiddlewareConsumer) {
        consumer
          .apply(LoggerMiddleware)
          .forRoutes('*');
      }
}

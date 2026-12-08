import {
  MiddlewareConsumer,
  Module,
  NestModule,
  RequestMethod,
} from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { AuthController } from './auth.controller.js';
import { PasswordRateLimitMiddleware } from './middlewares/password-rate-limit.middleware.js';

@Module({
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(PasswordRateLimitMiddleware)
      .forRoutes({ path: 'auth/change-password', method: RequestMethod.PATCH });
  }
}

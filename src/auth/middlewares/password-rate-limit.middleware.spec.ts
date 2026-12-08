import { PasswordRateLimitMiddleware } from './password-rate-limit.middleware.js';

describe('PasswordRateLimitMiddleware', () => {
  it('should be defined', () => {
    expect(new PasswordRateLimitMiddleware()).toBeDefined();
  });
});

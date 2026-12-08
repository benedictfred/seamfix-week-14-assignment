import {
  HttpException,
  HttpStatus,
  Injectable,
  NestMiddleware,
} from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

export const MAX_PASSWORD_CHANGES = 3;
export const RESTRICTION_WINDOW_MS = 4 * 60 * 60 * 1000;

interface ChangeRecord {
  /** Timestamps of successful changes inside the current 4-hour window. */
  changes: number[];
  /** Set once the limit is reached; no changes allowed until this time. */
  lockedUntil?: number;
}

@Injectable()
export class PasswordRateLimitMiddleware implements NestMiddleware {
  private readonly records = new Map<string, ChangeRecord>();

  use(req: Request, res: Response, next: NextFunction) {
    const email = (req.body as { email?: unknown } | undefined)?.email;

    if (typeof email !== 'string' || !email) {
      return next();
    }

    const key = email.toLowerCase();
    const now = Date.now();
    const record = this.getRecord(key, now);

    if (record.lockedUntil && now < record.lockedUntil) {
      const retryAfterSeconds = Math.ceil((record.lockedUntil - now) / 1000);
      res.setHeader('Retry-After', retryAfterSeconds);
      throw new HttpException(
        {
          statusCode: HttpStatus.TOO_MANY_REQUESTS,
          message: `You have changed your password ${MAX_PASSWORD_CHANGES} times. Try again after ${new Date(record.lockedUntil).toLocaleString()}.`,
          retryAfterSeconds,
        },
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }

    res.on('finish', () => {
      if (res.statusCode >= 200 && res.statusCode < 300) {
        this.recordSuccess(key, Date.now());
      }
    });

    next();
  }

  private getRecord(key: string, now: number): ChangeRecord {
    let record = this.records.get(key);
    if (!record) {
      record = { changes: [] };
      this.records.set(key, record);
    }

    if (record.lockedUntil && now >= record.lockedUntil) {
      record.lockedUntil = undefined;
      record.changes = [];
    }

    record.changes = record.changes.filter(
      (t) => now - t < RESTRICTION_WINDOW_MS,
    );
    return record;
  }

  private recordSuccess(key: string, now: number) {
    const record = this.getRecord(key, now);
    record.changes.push(now);

    if (record.changes.length >= MAX_PASSWORD_CHANGES) {
      record.lockedUntil = now + RESTRICTION_WINDOW_MS;
      record.changes = [];
    }
  }
}

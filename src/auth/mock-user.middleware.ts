import { Injectable, NestMiddleware } from '@nestjs/common';

@Injectable()
export class MockUserMiddleware implements NestMiddleware {
  use(req: any, res: any, next: () => void) {
    req.user = {
      sub: 'auth0|123456',
      email: 'admin@example.com',
      'https://example.com/roles': ['admin'],
    };

    next();
  }
}
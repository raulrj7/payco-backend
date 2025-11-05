import { Injectable } from '@nestjs/common';
import * as jwt from 'jsonwebtoken';

@Injectable()
export class AuthService {
  private readonly secret = 'supersecret';

  generateToken(userId: string) {
    return jwt.sign({ userId }, this.secret, { expiresIn: '1h' });
  }

  verifyToken(token: string) {
    return jwt.verify(token, this.secret);
  }
}

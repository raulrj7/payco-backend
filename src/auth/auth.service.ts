import { Injectable } from '@nestjs/common';
import * as jwt from 'jsonwebtoken';

@Injectable()
export class AuthService {
  private secret = process.env.JWT_SECRET || 'secret';

  generateToken(payload: any) {
    return jwt.sign(payload, this.secret, { expiresIn: '2h' });
  }

  verify(token: string) {
    return jwt.verify(token, this.secret);
  }
}

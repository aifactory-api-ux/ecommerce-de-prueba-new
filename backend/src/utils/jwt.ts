import jwt from 'jsonwebtoken';
import config from '../config';

export function generateJWT(userId: number): string {
  return jwt.sign({ user_id: userId }, config.JWT_SECRET, { expiresIn: config.JWT_EXPIRES_IN });
}

export function verifyJWT(token: string): { user_id: number; exp: number } {
  try {
    const payload = jwt.verify(token, config.JWT_SECRET) as { user_id: number; exp: number };
    return payload;
  } catch {
    throw new Error('Invalid or expired token');
  }
}

export class JWTError extends Error {}
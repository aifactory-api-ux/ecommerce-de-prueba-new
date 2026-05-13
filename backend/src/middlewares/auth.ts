import { Request, Response, NextFunction } from 'express';
import { verifyJWT } from '../utils/jwt';

export interface AuthenticatedRequest extends Request {
  user?: { id: number };
}

export class HTTPException extends Error {
  constructor(public statusCode: number, message: string) {
    super(message);
    this.name = 'HTTPException';
  }
}

export function authenticateJWT(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new HTTPException(401, 'Authorization token required');
    }

    const token = authHeader.substring(7);
    const payload = verifyJWT(token);
    req.user = { id: payload.user_id };
    next();
  } catch (error) {
    if (error instanceof HTTPException) {
      res.status(error.statusCode).json({ error: error.message });
    } else {
      res.status(401).json({ error: 'Invalid or expired token' });
    }
  }
}

export function requireAdmin(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  if (!req.user) {
    res.status(401).json({ error: 'Unauthorized' });
    return;
  }
  next();
}
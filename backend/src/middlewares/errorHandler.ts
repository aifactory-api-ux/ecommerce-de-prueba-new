import { Request, Response, NextFunction } from 'express';

export class HTTPException extends Error {
  constructor(public statusCode: number, public detail?: string) {
    super(detail || 'An error occurred');
    this.name = 'HTTPException';
  }
}

export function errorHandler(err: Error, req: Request, res: Response, next: NextFunction): void {
  console.error('Error:', err);

  if (err instanceof HTTPException) {
    res.status(err.statusCode).json({ error: err.detail || err.message });
    return;
  }

  if (err.name === 'ValidationError' || err.message.includes('validation')) {
    res.status(422).json({ error: err.message });
    return;
  }

  res.status(500).json({ error: 'Internal Server Error' });
}
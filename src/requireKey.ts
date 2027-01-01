import type { Request, Response, NextFunction } from 'express';

export default function requireKey(req: Request, res: Response, next: NextFunction) {
  const key = process.env.API_KEY;
  if (!key || req.get('x-api-key') !== key) {
    res.status(401).json({ error: 'Unauthorized' });
    return;
  }
  next();
}

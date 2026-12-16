import jwt from 'jsonwebtoken';
import { jwtSecret } from '../config.js';
import { HttpError } from './errors.js';

export function requireAuth(req, _res, next) {
  const [scheme, token] = (req.headers.authorization ?? '').split(' ');
  if (scheme !== 'Bearer' || !token) return next(new HttpError(401, 'Authentication required'));
  try {
    const payload = jwt.verify(token, jwtSecret, { algorithms: ['HS256'] });
    req.userId = Number(payload.sub);
    return next();
  } catch {
    return next(new HttpError(401, 'Invalid or expired token'));
  }
}

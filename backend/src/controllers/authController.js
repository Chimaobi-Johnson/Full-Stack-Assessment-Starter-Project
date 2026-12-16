import * as authService from '../services/authService.js';
import { parseCredentials } from '../validation.js';

export function parseCredentials(body) {
  const { email, password } = body ?? {};
  if (typeof email !== 'string' || typeof password !== 'string' || !email.trim() || !password) {
    fail('email and password are required');
  }
  return { email: checkText(email, 'email', 255).toLowerCase(), password };
}


export async function login(req, res) {
  res.json(await authService.login(parseCredentials(req.body)));
}

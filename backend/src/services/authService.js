import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { jwtSecret } from '../config/config.js';
import { HttpError } from '../middleware/errors.js';
import * as users from '../repositories/userRepository.js';

// Compared against when the email is unknown, so timing does not reveal valid emails.
const DUMMY_HASH = bcrypt.hashSync('unused', 10);

export async function login({ email, password }) {
  const user = await users.findByEmail(email);
  const matches = await bcrypt.compare(password, user?.passwordHash ?? DUMMY_HASH);
  if (!user || !matches) throw new HttpError(401, 'Invalid email or password');

  const token = jwt.sign({}, jwtSecret, {
    subject: String(user.id),
    expiresIn: '1h',
    algorithm: 'HS256',
  });
  return { token, user: { id: user.id, fullName: user.fullName } };
}

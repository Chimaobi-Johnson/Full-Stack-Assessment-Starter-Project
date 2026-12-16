import { pool } from '../db.js';

export async function findByEmail(email) {
  const { rows } = await pool.query(
    `SELECT UserID AS id, FullName AS "fullName", PasswordHash AS "passwordHash"
     FROM Users WHERE Email = $1`,
    [email],
  );
  return rows[0];
}

export async function exists(id, db = pool) {
  const { rowCount } = await db.query('SELECT 1 FROM Users WHERE UserID = $1', [id]);
  return rowCount > 0;
}

export async function findAll() {
  const { rows } = await pool.query(
    'SELECT UserID AS id, FullName AS "fullName" FROM Users ORDER BY FullName, UserID',
  );
  return rows;
}

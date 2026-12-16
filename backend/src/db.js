import 'dotenv/config';
import pg from 'pg';

export const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
});

// Without a listener, a dropped idle connection would crash the process.
pool.on('error', (err) => console.error('Idle database client error:', err.message));
pool.on('connect', () => console.log('Database connected'));

export async function withTransaction(work) {
  const client = await pool.connect();
    try {
        await client.query('BEGIN');
        const result = await work(client);
        await client.query('COMMIT');
        return result;
    } catch (err) {
        await client.query('ROLLBACK').catch(() => {});
        throw err;
    } finally {
        client.release();
    }
}



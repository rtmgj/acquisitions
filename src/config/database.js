import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-postgres';
import pg from 'pg';

const sql = new pg.Pool({
    connectionString: process.env.DATABASE_URL,
});

const db = drizzle(sql);

export { db, sql };
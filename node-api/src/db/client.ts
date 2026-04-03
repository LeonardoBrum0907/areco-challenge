import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";

const pool = new Pool({
   connectionString: process.env.DATABASE_URL,
});

export const db = drizzle(pool);

export type DbClient = typeof db;
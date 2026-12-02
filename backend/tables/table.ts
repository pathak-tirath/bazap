import { pool } from "../database/db.ts";
export const initDB = async () => {
  await pool.query(`CREATE TABLE IF NOT EXISTS products (
    product_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    description TEXT,
    image_uri VARCHAR(255),
    price NUMERIC(10,2) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT  NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT  NOW()

    )`);
};

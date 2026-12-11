import 'dotenv/config'
import { readFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'
import pg from 'pg'

const __dirname = dirname(fileURLToPath(import.meta.url))
const schema = readFileSync(join(__dirname, '..', 'db', 'schema.sql'), 'utf8')

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_URL ? { rejectUnauthorized: false } : false,
})

try {
  await pool.query(schema)
  console.log('Schema applied successfully — all tables verified/created.')
} catch (err) {
  console.error('Schema init failed:', err.message)
  process.exitCode = 1
} finally {
  await pool.end()
}

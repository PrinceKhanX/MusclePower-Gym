import 'dotenv/config'
import pg from 'pg'

const { Pool, types } = pg
types.setTypeParser(1082, (v) => v) // DATE -> 'YYYY-MM-DD' string

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_URL ? { rejectUnauthorized: false } : false,
  max: 10,
  idleTimeoutMillis: 30000,
})

pool.on('error', (err) => {
  console.error('Unexpected database pool error:', err)
})

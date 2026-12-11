import 'dotenv/config'
import bcrypt from 'bcryptjs'
import { pool } from '../src/db/index.js'

const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env

if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
  console.error('ADMIN_EMAIL and ADMIN_PASSWORD environment variables are required.')
  process.exit(1)
}

const hash = await bcrypt.hash(ADMIN_PASSWORD, 10)

try {
  const result = await pool.query(
    `INSERT INTO users (name, email, password_hash, role)
     VALUES ($1, $2, $3, 'admin')
     ON CONFLICT (email) DO UPDATE
       SET password_hash = EXCLUDED.password_hash, role = 'admin'
     RETURNING id, email, role`,
    [(ADMIN_NAME || 'Administrator').trim(), ADMIN_EMAIL.trim().toLowerCase(), hash]
  )
  const u = result.rows[0]
  console.log(`Admin account ready: ${u.email} (id ${u.id}, role ${u.role})`)
} catch (err) {
  console.error('Admin seed failed:', err.message)
  process.exitCode = 1
} finally {
  await pool.end()
}

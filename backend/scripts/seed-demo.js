import 'dotenv/config'
import bcrypt from 'bcryptjs'
import { pool } from '../src/db/index.js'

const DEMO = {
  admin: {
    name: process.env.DEMO_ADMIN_NAME || 'Gym Admin',
    email: (process.env.DEMO_ADMIN_EMAIL || 'admin@musclepower.gym').toLowerCase(),
    password: process.env.DEMO_ADMIN_PASSWORD || 'MusclePowerDemo2026!',
  },
  member: {
    name: process.env.DEMO_MEMBER_NAME || 'Demo Member',
    email: (process.env.DEMO_MEMBER_EMAIL || 'member@musclepower.gym').toLowerCase(),
    password: process.env.DEMO_MEMBER_PASSWORD || 'MemberDemo2026!',
    phone: '+1 (555) 000-0000',
    address: 'MusclePower Gym — Demo Account',
  },
}

const upsertUser = async (client, { name, email, password, role }) => {
  const hash = await bcrypt.hash(password, 10)
  const result = await client.query(
    `INSERT INTO users (name, email, password_hash, role)
     VALUES ($1, $2, $3, $4)
     ON CONFLICT (email) DO UPDATE
       SET password_hash = EXCLUDED.password_hash,
           name = EXCLUDED.name,
           role = EXCLUDED.role
     RETURNING id, email, role`,
    [name, email, hash, role]
  )
  return result.rows[0]
}

const client = await pool.connect()
try {
  await client.query('BEGIN')

  const admin = await upsertUser(client, { ...DEMO.admin, role: 'admin' })

  const memberUser = await upsertUser(client, { ...DEMO.member, role: 'member' })
  await client.query(
    `INSERT INTO members (user_id, phone, address)
     VALUES ($1, $2, $3)
     ON CONFLICT (user_id) DO UPDATE
       SET phone = EXCLUDED.phone, address = EXCLUDED.address`,
    [memberUser.id, DEMO.member.phone, DEMO.member.address]
  )

  await client.query('COMMIT')
  console.log(`Demo accounts ready:`)
  console.log(`  Admin : ${admin.email} (id ${admin.id}, role ${admin.role})`)
  console.log(`  Member: ${DEMO.member.email} (id ${memberUser.id}, role ${memberUser.role})`)
} catch (err) {
  await client.query('ROLLBACK')
  console.error('Demo seed failed:', err.message)
  process.exitCode = 1
} finally {
  client.release()
  await pool.end()
}

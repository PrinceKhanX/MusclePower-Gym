import bcrypt from 'bcryptjs'
import { pool } from '../db/index.js'

const BCRYPT_ROUNDS = 10
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const memberSelect = `SELECT m.id, m.user_id, m.phone, m.address, m.created_at,
       u.name, u.email, u.role
FROM members m JOIN users u ON u.id = m.user_id`

const publicMember = (r) => ({
  id: r.id, user_id: r.user_id, name: r.name, email: r.email, role: r.role,
  phone: r.phone, address: r.address, created_at: r.created_at,
})

export const getMe = async (req, res, next) => {
  try {
    const result = await pool.query(`${memberSelect} WHERE m.user_id = $1`, [req.user.id])
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Member profile not found' })
    }
    res.json({ member: result.rows[0] })
  } catch (err) {
    next(err)
  }
}

export const updateMe = async (req, res, next) => {
  try {
    const { name, phone, address } = req.body || {}
    const client = await pool.connect()
    try {
      await client.query('BEGIN')
      if (name !== undefined) {
        if (typeof name !== 'string' || !name.trim()) {
          await client.query('ROLLBACK')
          return res.status(400).json({ error: 'Name cannot be empty' })
        }
        await client.query('UPDATE users SET name = $1 WHERE id = $2', [name.trim(), req.user.id])
      }
      const memberResult = await client.query(
        `UPDATE members SET
           phone = COALESCE($2, phone),
           address = COALESCE($3, address)
         WHERE user_id = $1
         RETURNING id, user_id, phone, address, created_at`,
        [req.user.id, phone ?? null, address ?? null]
      )
      await client.query('COMMIT')
      if (memberResult.rows.length === 0) {
        return res.status(404).json({ error: 'Member profile not found' })
      }
      res.json({ member: memberResult.rows[0] })
    } catch (err) {
      await client.query('ROLLBACK')
      throw err
    } finally {
      client.release()
    }
  } catch (err) {
    next(err)
  }
}

// ---------- Admin CRUD ----------

export const listMembers = async (req, res, next) => {
  try {
    const result = await pool.query(`${memberSelect} ORDER BY m.id`)
    res.json({ members: result.rows.map(publicMember) })
  } catch (err) {
    next(err)
  }
}

export const getMember = async (req, res, next) => {
  try {
    const id = Number(req.params.id)
    if (!Number.isInteger(id)) return res.status(400).json({ error: 'Invalid member id' })
    const result = await pool.query(`${memberSelect} WHERE m.id = $1`, [id])
    if (result.rows.length === 0) return res.status(404).json({ error: 'Member not found' })
    res.json({ member: publicMember(result.rows[0]) })
  } catch (err) {
    next(err)
  }
}

export const createMember = async (req, res, next) => {
  try {
    const { name, email, password, phone, address } = req.body || {}
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email and password are required' })
    }
    if (!EMAIL_RE.test(email)) return res.status(400).json({ error: 'Invalid email address' })
    if (typeof password !== 'string' || password.length < 8) {
      return res.status(400).json({ error: 'Password must be at least 8 characters' })
    }

    const passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS)
    const client = await pool.connect()
    try {
      await client.query('BEGIN')
      const userResult = await client.query(
        `INSERT INTO users (name, email, password_hash, role)
         VALUES ($1, $2, $3, 'member') RETURNING id, name, email, role`,
        [name.trim(), email.trim().toLowerCase(), passwordHash]
      )
      const memberResult = await client.query(
        `INSERT INTO members (user_id, phone, address) VALUES ($1, $2, $3)
         RETURNING id, user_id, phone, address, created_at`,
        [userResult.rows[0].id, phone || null, address || null]
      )
      await client.query('COMMIT')
      res.status(201).json({ member: { ...userResult.rows[0], ...memberResult.rows[0] } })
    } catch (err) {
      await client.query('ROLLBACK')
      if (err.code === '23505') {
        return res.status(409).json({ error: 'An account with this email already exists' })
      }
      throw err
    } finally {
      client.release()
    }
  } catch (err) {
    next(err)
  }
}

export const updateMember = async (req, res, next) => {
  try {
    const id = Number(req.params.id)
    if (!Number.isInteger(id)) return res.status(400).json({ error: 'Invalid member id' })
    const { name, email, phone, address } = req.body || {}

    const existing = await pool.query('SELECT user_id FROM members WHERE id = $1', [id])
    if (existing.rows.length === 0) return res.status(404).json({ error: 'Member not found' })
    const userId = existing.rows[0].user_id

    if (email !== undefined && (typeof email !== 'string' || !EMAIL_RE.test(email))) {
      return res.status(400).json({ error: 'Invalid email address' })
    }
    if (name !== undefined && (typeof name !== 'string' || !name.trim())) {
      return res.status(400).json({ error: 'Name cannot be empty' })
    }

    const client = await pool.connect()
    try {
      await client.query('BEGIN')
      await client.query(
        `UPDATE users SET
           name = COALESCE($2, name),
           email = COALESCE($3, email)
         WHERE id = $1`,
        [userId, name?.trim() || null, email?.trim().toLowerCase() || null]
      )
      const result = await client.query(
        `UPDATE members SET
           phone = COALESCE($2, phone),
           address = COALESCE($3, address)
         WHERE id = $1
         RETURNING id, user_id, phone, address, created_at`,
        [id, phone ?? null, address ?? null]
      )
      await client.query('COMMIT')
      const userResult = await pool.query(
        'SELECT name, email, role FROM users WHERE id = $1', [userId]
      )
      res.json({ member: { ...result.rows[0], ...userResult.rows[0] } })
    } catch (err) {
      await client.query('ROLLBACK')
      if (err.code === '23505') {
        return res.status(409).json({ error: 'An account with this email already exists' })
      }
      throw err
    } finally {
      client.release()
    }
  } catch (err) {
    next(err)
  }
}

export const deleteMember = async (req, res, next) => {
  try {
    const id = Number(req.params.id)
    if (!Number.isInteger(id)) return res.status(400).json({ error: 'Invalid member id' })
    const existing = await pool.query('SELECT user_id FROM members WHERE id = $1', [id])
    if (existing.rows.length === 0) return res.status(404).json({ error: 'Member not found' })
    // Deleting the user cascades to members and memberships
    await pool.query('DELETE FROM users WHERE id = $1', [existing.rows[0].user_id])
    res.json({ message: 'Member deleted' })
  } catch (err) {
    next(err)
  }
}

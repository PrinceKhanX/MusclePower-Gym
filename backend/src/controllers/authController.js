import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { config } from '../config/index.js'
import { pool } from '../db/index.js'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const BCRYPT_ROUNDS = 10

const publicUser = (u) => ({ id: u.id, name: u.name, email: u.email, role: u.role })

const signToken = (user) =>
  jwt.sign({ id: user.id, role: user.role }, config.jwtSecret, {
    expiresIn: config.jwtExpiresIn,
  })

export const register = async (req, res, next) => {
  try {
    const { name, email, password, phone, address } = req.body || {}

    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email and password are required' })
    }
    if (!EMAIL_RE.test(email)) {
      return res.status(400).json({ error: 'Invalid email address' })
    }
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
      const user = userResult.rows[0]
      await client.query(
        'INSERT INTO members (user_id, phone, address) VALUES ($1, $2, $3)',
        [user.id, phone || null, address || null]
      )
      await client.query('COMMIT')
      res.status(201).json({ token: signToken(user), user: publicUser(user) })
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

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body || {}
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' })
    }

    const result = await pool.query(
      'SELECT id, name, email, role, password_hash FROM users WHERE email = $1',
      [email.trim().toLowerCase()]
    )
    const user = result.rows[0]
    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return res.status(401).json({ error: 'Invalid email or password' })
    }

    res.json({ token: signToken(user), user: publicUser(user) })
  } catch (err) {
    next(err)
  }
}

export const me = (req, res) => {
  res.json({ user: publicUser(req.user) })
}

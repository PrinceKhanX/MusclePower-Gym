import jwt from 'jsonwebtoken'
import { config } from '../config/index.js'
import { pool } from '../db/index.js'

export const authenticate = async (req, res, next) => {
  const header = req.headers.authorization
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Authentication required' })
  }

  try {
    const token = header.slice(7)
    const payload = jwt.verify(token, config.jwtSecret)
    const result = await pool.query(
      'SELECT id, name, email, role FROM users WHERE id = $1',
      [payload.id]
    )
    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'User not found' })
    }
    req.user = result.rows[0]
    next()
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ error: 'Token expired' })
    }
    return res.status(401).json({ error: 'Invalid token' })
  }
}

export const authorize = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    return res.status(403).json({ error: 'Forbidden: insufficient permissions' })
  }
  next()
}

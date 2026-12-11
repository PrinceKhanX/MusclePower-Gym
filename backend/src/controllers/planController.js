import { pool } from '../db/index.js'

const validPlan = (body) => {
  const { name, description, price, duration } = body || {}
  if (!name || typeof name !== 'string' || !name.trim()) {
    return 'Plan name is required'
  }
  const p = Number(price)
  if (price === undefined || price === null || price === '' || !Number.isFinite(p) || p < 0) {
    return 'Price must be a non-negative number'
  }
  if (!duration || typeof duration !== 'string' || !duration.trim()) {
    return 'Duration is required'
  }
  return null
}

export const listPlans = async (req, res, next) => {
  try {
    const result = await pool.query('SELECT * FROM membership_plans ORDER BY id')
    res.json({ plans: result.rows })
  } catch (err) {
    next(err)
  }
}

export const getPlan = async (req, res, next) => {
  try {
    const id = Number(req.params.id)
    if (!Number.isInteger(id)) return res.status(400).json({ error: 'Invalid plan id' })
    const result = await pool.query('SELECT * FROM membership_plans WHERE id = $1', [id])
    if (result.rows.length === 0) return res.status(404).json({ error: 'Plan not found' })
    res.json({ plan: result.rows[0] })
  } catch (err) {
    next(err)
  }
}

export const createPlan = async (req, res, next) => {
  try {
    const err = validPlan(req.body)
    if (err) return res.status(400).json({ error: err })
    const { name, description, price, duration } = req.body
    const result = await pool.query(
      `INSERT INTO membership_plans (name, description, price, duration)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [name.trim(), description || null, Number(price), duration.trim()]
    )
    res.status(201).json({ plan: result.rows[0] })
  } catch (err) {
    next(err)
  }
}

export const updatePlan = async (req, res, next) => {
  try {
    const id = Number(req.params.id)
    if (!Number.isInteger(id)) return res.status(400).json({ error: 'Invalid plan id' })
    const { name, description, price, duration } = req.body || {}

    if (price !== undefined) {
      const p = Number(price)
      if (!Number.isFinite(p) || p < 0) {
        return res.status(400).json({ error: 'Price must be a non-negative number' })
      }
    }
    if (name !== undefined && (typeof name !== 'string' || !name.trim())) {
      return res.status(400).json({ error: 'Plan name cannot be empty' })
    }
    if (duration !== undefined && (typeof duration !== 'string' || !duration.trim())) {
      return res.status(400).json({ error: 'Duration cannot be empty' })
    }

    const result = await pool.query(
      `UPDATE membership_plans SET
         name = COALESCE($2, name),
         description = COALESCE($3, description),
         price = COALESCE($4, price),
         duration = COALESCE($5, duration)
       WHERE id = $1 RETURNING *`,
      [id, name?.trim() || null, description ?? null,
       price !== undefined ? Number(price) : null, duration?.trim() || null]
    )
    if (result.rows.length === 0) return res.status(404).json({ error: 'Plan not found' })
    res.json({ plan: result.rows[0] })
  } catch (err) {
    next(err)
  }
}

export const deletePlan = async (req, res, next) => {
  try {
    const id = Number(req.params.id)
    if (!Number.isInteger(id)) return res.status(400).json({ error: 'Invalid plan id' })
    const result = await pool.query('DELETE FROM membership_plans WHERE id = $1 RETURNING id', [id])
    if (result.rows.length === 0) return res.status(404).json({ error: 'Plan not found' })
    res.json({ message: 'Plan deleted' })
  } catch (err) {
    next(err)
  }
}

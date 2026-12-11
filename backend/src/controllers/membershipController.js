import { pool } from '../db/index.js'

const STATUSES = ['active', 'expired', 'cancelled']

const membershipSelect = `SELECT ms.id, ms.member_id, ms.plan_id, ms.start_date, ms.end_date,
       ms.status, ms.created_at,
       m.user_id, u.name AS member_name, u.email AS member_email,
       p.name AS plan_name, p.price AS plan_price, p.duration AS plan_duration
FROM memberships ms
JOIN members m ON m.id = ms.member_id
JOIN users u ON u.id = m.user_id
JOIN membership_plans p ON p.id = ms.plan_id`

const parseId = (v) => {
  const n = Number(v)
  return Number.isInteger(n) ? n : null
}

const parseDate = (v) => {
  if (typeof v !== 'string' || !v.trim()) return null
  const d = new Date(v)
  return Number.isNaN(d.getTime()) ? null : d.toISOString().slice(0, 10)
}

const validateMembershipInput = async (body, { partial = false } = {}) => {
  const { member_id, plan_id, start_date, end_date, status } = body || {}
  const out = {}
  const errors = {}

  if (!partial || member_id !== undefined) {
    const mid = parseId(member_id)
    if (mid === null) errors.member_id = 'Valid member_id is required'
    else {
      const r = await pool.query('SELECT id FROM members WHERE id = $1', [mid])
      if (r.rows.length === 0) errors.member_id = 'Member not found'
      else out.member_id = mid
    }
  }
  if (!partial || plan_id !== undefined) {
    const pid = parseId(plan_id)
    if (pid === null) errors.plan_id = 'Valid plan_id is required'
    else {
      const r = await pool.query('SELECT id FROM membership_plans WHERE id = $1', [pid])
      if (r.rows.length === 0) errors.plan_id = 'Plan not found'
      else out.plan_id = pid
    }
  }
  if (!partial || start_date !== undefined) {
    const d = parseDate(start_date)
    if (d === null) errors.start_date = 'Valid start_date (YYYY-MM-DD) is required'
    else out.start_date = d
  }
  if (!partial || end_date !== undefined) {
    const d = parseDate(end_date)
    if (d === null) errors.end_date = 'Valid end_date (YYYY-MM-DD) is required'
    else out.end_date = d
  }
  if (status !== undefined) {
    if (!STATUSES.includes(status)) errors.status = `Status must be one of: ${STATUSES.join(', ')}`
    else out.status = status
  }

  if (out.start_date && out.end_date && out.end_date < out.start_date) {
    errors.end_date = 'end_date must be on or after start_date'
  }
  return { out, errors }
}

export const listMemberships = async (req, res, next) => {
  try {
    const result = await pool.query(`${membershipSelect} ORDER BY ms.id DESC`)
    res.json({ memberships: result.rows })
  } catch (err) {
    next(err)
  }
}

export const getMembership = async (req, res, next) => {
  try {
    const id = parseId(req.params.id)
    if (id === null) return res.status(400).json({ error: 'Invalid membership id' })
    const result = await pool.query(`${membershipSelect} WHERE ms.id = $1`, [id])
    if (result.rows.length === 0) return res.status(404).json({ error: 'Membership not found' })
    res.json({ membership: result.rows[0] })
  } catch (err) {
    next(err)
  }
}

export const createMembership = async (req, res, next) => {
  try {
    const { out, errors } = await validateMembershipInput(req.body)
    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ error: 'Validation failed', details: errors })
    }
    const result = await pool.query(
      `INSERT INTO memberships (member_id, plan_id, start_date, end_date, status)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [out.member_id, out.plan_id, out.start_date, out.end_date, out.status || 'active']
    )
    res.status(201).json({ membership: result.rows[0] })
  } catch (err) {
    if (err.code === '23503') return res.status(400).json({ error: 'Invalid member or plan reference' })
    next(err)
  }
}

export const updateMembership = async (req, res, next) => {
  try {
    const id = parseId(req.params.id)
    if (id === null) return res.status(400).json({ error: 'Invalid membership id' })

    const existing = await pool.query('SELECT * FROM memberships WHERE id = $1', [id])
    if (existing.rows.length === 0) return res.status(404).json({ error: 'Membership not found' })

    const { out, errors } = await validateMembershipInput(req.body, { partial: true })
    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ error: 'Validation failed', details: errors })
    }

    // Merge with existing values to validate date ordering across partial updates
    const toDateStr = (v) =>
      v instanceof Date ? v.toISOString().slice(0, 10) : String(v).slice(0, 10)
    const merged = {
      ...existing.rows[0],
      ...out,
      start_date: out.start_date ?? toDateStr(existing.rows[0].start_date),
      end_date: out.end_date ?? toDateStr(existing.rows[0].end_date),
    }
    if (merged.end_date < merged.start_date) {
      return res.status(400).json({ error: 'end_date must be on or after start_date' })
    }

    const result = await pool.query(
      `UPDATE memberships SET
         member_id = $2, plan_id = $3, start_date = $4, end_date = $5, status = $6
       WHERE id = $1 RETURNING *`,
      [id, merged.member_id, merged.plan_id, merged.start_date, merged.end_date, merged.status]
    )
    res.json({ membership: result.rows[0] })
  } catch (err) {
    if (err.code === '23503') return res.status(400).json({ error: 'Invalid member or plan reference' })
    next(err)
  }
}

export const deleteMembership = async (req, res, next) => {
  try {
    const id = parseId(req.params.id)
    if (id === null) return res.status(400).json({ error: 'Invalid membership id' })
    const result = await pool.query('DELETE FROM memberships WHERE id = $1 RETURNING id', [id])
    if (result.rows.length === 0) return res.status(404).json({ error: 'Membership not found' })
    res.json({ message: 'Membership deleted' })
  } catch (err) {
    next(err)
  }
}

import { pool } from '../db/index.js'

export const listPrograms = async (req, res, next) => {
  try {
    const result = await pool.query('SELECT * FROM programs ORDER BY id')
    res.json({ programs: result.rows })
  } catch (err) {
    next(err)
  }
}

export const getProgram = async (req, res, next) => {
  try {
    const id = Number(req.params.id)
    if (!Number.isInteger(id)) return res.status(400).json({ error: 'Invalid program id' })
    const result = await pool.query('SELECT * FROM programs WHERE id = $1', [id])
    if (result.rows.length === 0) return res.status(404).json({ error: 'Program not found' })
    res.json({ program: result.rows[0] })
  } catch (err) {
    next(err)
  }
}

export const createProgram = async (req, res, next) => {
  try {
    const { name, description } = req.body || {}
    if (!name || typeof name !== 'string' || !name.trim()) {
      return res.status(400).json({ error: 'Program name is required' })
    }
    const result = await pool.query(
      'INSERT INTO programs (name, description) VALUES ($1, $2) RETURNING *',
      [name.trim(), description || null]
    )
    res.status(201).json({ program: result.rows[0] })
  } catch (err) {
    next(err)
  }
}

export const updateProgram = async (req, res, next) => {
  try {
    const id = Number(req.params.id)
    if (!Number.isInteger(id)) return res.status(400).json({ error: 'Invalid program id' })
    const { name, description } = req.body || {}
    if (name !== undefined && (typeof name !== 'string' || !name.trim())) {
      return res.status(400).json({ error: 'Program name cannot be empty' })
    }
    const result = await pool.query(
      `UPDATE programs SET
         name = COALESCE($2, name),
         description = COALESCE($3, description)
       WHERE id = $1 RETURNING *`,
      [id, name?.trim() || null, description ?? null]
    )
    if (result.rows.length === 0) return res.status(404).json({ error: 'Program not found' })
    res.json({ program: result.rows[0] })
  } catch (err) {
    next(err)
  }
}

export const deleteProgram = async (req, res, next) => {
  try {
    const id = Number(req.params.id)
    if (!Number.isInteger(id)) return res.status(400).json({ error: 'Invalid program id' })
    const result = await pool.query('DELETE FROM programs WHERE id = $1 RETURNING id', [id])
    if (result.rows.length === 0) return res.status(404).json({ error: 'Program not found' })
    res.json({ message: 'Program deleted' })
  } catch (err) {
    next(err)
  }
}

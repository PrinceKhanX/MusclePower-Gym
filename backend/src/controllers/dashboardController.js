import { pool } from '../db/index.js'

export const stats = async (req, res, next) => {
  try {
    const [members, programs, plans, active] = await Promise.all([
      pool.query('SELECT COUNT(*)::int AS count FROM members'),
      pool.query('SELECT COUNT(*)::int AS count FROM programs'),
      pool.query('SELECT COUNT(*)::int AS count FROM membership_plans'),
      pool.query("SELECT COUNT(*)::int AS count FROM memberships WHERE status = 'active'"),
    ])
    res.json({
      totalMembers: members.rows[0].count,
      totalPrograms: programs.rows[0].count,
      totalPlans: plans.rows[0].count,
      activeMemberships: active.rows[0].count,
    })
  } catch (err) {
    next(err)
  }
}

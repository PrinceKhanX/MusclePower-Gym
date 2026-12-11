import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { config } from './config/index.js'
import { pool } from './db/index.js'
import { errorHandler, notFound } from './middleware/errorHandler.js'
import authRoutes from './routes/auth.js'
import memberRoutes from './routes/members.js'
import programRoutes from './routes/programs.js'
import planRoutes from './routes/plans.js'
import membershipRoutes from './routes/memberships.js'
import dashboardRoutes from './routes/dashboard.js'

const app = express()

app.use(cors({
  origin: config.clientUrl ? config.clientUrl.split(',') : true,
  credentials: true,
}))
app.use(express.json())

app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1')
    res.json({ status: 'ok', database: 'connected' })
  } catch {
    res.status(503).json({ status: 'error', database: 'disconnected' })
  }
})

app.use('/api/auth', authRoutes)
app.use('/api/members', memberRoutes)
app.use('/api/programs', programRoutes)
app.use('/api/plans', planRoutes)
app.use('/api/memberships', membershipRoutes)
app.use('/api/dashboard', dashboardRoutes)

app.use(notFound)
app.use(errorHandler)

app.listen(config.port, () => {
  console.log(`MusclePower Gym API running on http://localhost:${config.port}`)
})

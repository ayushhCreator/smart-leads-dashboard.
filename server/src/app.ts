import 'express-async-errors'
import express from 'express'
import cors from 'cors'
import authRoutes from './routes/auth.routes'
import leadsRoutes from './routes/leads.routes'
import { errorHandler } from './middleware/error.middleware'
import { AppError } from './utils/AppError'

const app = express()

// ─── Global Middleware ─────────────────────────────────────────────────────────

app.use(
  cors({
    origin: process.env['CLIENT_URL'] ?? 'http://localhost:3000',
    credentials: true,
  }),
)

app.use(express.json({ limit: '10kb' }))
app.use(express.urlencoded({ extended: true }))

// ─── Health Check ──────────────────────────────────────────────────────────────

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// ─── API Routes ────────────────────────────────────────────────────────────────

app.use('/api/auth', authRoutes)
app.use('/api/leads', leadsRoutes)

// ─── 404 Handler ──────────────────────────────────────────────────────────────

app.all('*', (req, _res, next) => {
  next(new AppError(`Route ${req.originalUrl} not found.`, 404))
})

// ─── Global Error Handler ─────────────────────────────────────────────────────

app.use(errorHandler)

export default app

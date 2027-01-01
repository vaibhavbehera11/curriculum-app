// The Express app: all routes. index.js starts it.
import express from 'express'
import { isDatabaseConnected } from './db.js'
import { authRoutes } from './routes/auth.js'
import { courseRoutes } from './routes/courses.js'
import { teacherRoutes } from './routes/teachers.js'

export const app = express()

app.get('/api/health', async (req, res) => {
  const connected = await isDatabaseConnected()
  res.status(connected ? 200 : 503).json({
    server: 'ok',
    database: connected ? 'connected' : 'disconnected',
  })
})

app.use('/api', (req, res, next) => {
  res.set('Cache-Control', 'no-store')
  // Changes must be sent as JSON, which another website cannot do with your cookie.
  if (req.method !== 'GET' && !req.is('application/json')) {
    return res.status(415).json({ error: 'Send JSON.' })
  }
  next()
})
app.use('/api/courses', courseRoutes) // reads its own, larger body
app.use(express.json({ limit: '10kb' }))
app.use('/api/auth', authRoutes)
app.use('/api/teachers', teacherRoutes)
app.use('/api', (req, res) => res.status(404).json({ error: 'Not found.' }))

app.use((error, req, res, next) => {
  if (error.code === 11000) return res.status(409).json({ error: 'That email is already used.' })
  if (error.type === 'entity.parse.failed') return res.status(400).json({ error: 'Invalid request.' })
  if (error.type === 'entity.too.large') return res.status(413).json({ error: 'That is too much text to save.' })
  console.error(error.message)
  res.status(500).json({ error: 'Something went wrong on the server. Check its terminal.' })
})

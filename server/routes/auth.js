import { Router } from 'express'
import { rateLimit } from 'express-rate-limit'
import { dropSession, endAllSessions, endSession, publicUser, requireLogin, startSession } from '../auth.js'
import { User } from '../models/User.js'
import { MAX_LENGTH, MIN_LENGTH, checkPassword, hashPassword } from '../passwords.js'

export const authRoutes = Router()

// Slows down password guessing: 10 wrong tries, then wait 15 minutes.
const limit = rateLimit({
  windowMs: 15 * 60 * 1000, limit: 10, skipSuccessfulRequests: true,
  standardHeaders: true, legacyHeaders: false,
  message: { error: 'Too many wrong tries. Wait 15 minutes.' },
})

// Checked when the email is unknown, so both cases take the same time.
const dummyHash = await hashPassword('not-a-real-password')

const isPassword = (value) => typeof value === 'string' && value.length > 0 && value.length <= MAX_LENGTH

authRoutes.post('/login', limit, async (req, res) => {
  const { email, password } = req.body ?? {}
  if (typeof email !== 'string' || !isPassword(password)) {
    return res.status(400).json({ error: 'Enter your email and password.' })
  }
  const user = await User.findOne({ email: email.trim().toLowerCase() })
  const correct = await checkPassword(password, user ? user.passwordHash : dummyHash)
  if (!user || !correct) return res.status(401).json({ error: 'Wrong email or password.' })
  await dropSession(req)
  await startSession(res, user)
  res.json({ user: publicUser(user) })
})

authRoutes.post('/logout', async (req, res) => {
  await endSession(req, res)
  res.json({ ok: true })
})

authRoutes.get('/me', requireLogin, (req, res) => res.json({ user: publicUser(req.user) }))

authRoutes.post('/password', requireLogin, limit, async (req, res) => {
  const { currentPassword, newPassword } = req.body ?? {}
  if (!isPassword(currentPassword) || !(await checkPassword(currentPassword, req.user.passwordHash))) {
    return res.status(400).json({ error: 'Your current password is wrong.' })
  }
  if (!isPassword(newPassword) || newPassword.length < MIN_LENGTH) {
    return res.status(400).json({ error: `The new password needs at least ${MIN_LENGTH} characters.` })
  }
  req.user.passwordHash = await hashPassword(newPassword)
  await req.user.save()
  await endAllSessions(req.user._id)
  await startSession(res, req.user) // this browser stays logged in
  res.json({ ok: true })
})

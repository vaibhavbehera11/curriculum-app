// Passwords, login sessions and role checks.
// The browser only holds a random token in a cookie it cannot read.
// Who the user is, and their role, is looked up in the database on every request.
import { createHash, randomBytes, randomInt, scrypt, timingSafeEqual } from 'node:crypto'
import { promisify } from 'node:util'
import { Session, User } from './models.js'

// ---- Passwords ----
// Passwords are only ever stored as salted scrypt hashes.

const scryptAsync = promisify(scrypt)
export const MIN_LENGTH = 8
export const MAX_LENGTH = 200

export async function hashPassword(password) {
  const salt = randomBytes(16)
  const hash = await scryptAsync(password, salt, 64)
  return `${salt.toString('hex')}:${hash.toString('hex')}`
}

export async function checkPassword(password, stored) {
  const [salt, hash] = stored.split(':')
  const actual = await scryptAsync(password, Buffer.from(salt, 'hex'), 64)
  return timingSafeEqual(actual, Buffer.from(hash, 'hex'))
}

// 12 random characters, leaving out look-alikes such as O/0 and l/1.
export function generatePassword() {
  const letters = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789'
  return Array.from({ length: 12 }, () => letters[randomInt(letters.length)]).join('')
}

// ---- Login sessions ----
const COOKIE = 'session'
const LIFETIME = 8 * 60 * 60 * 1000 // 8 hours
const cookieOptions = { httpOnly: true, sameSite: 'strict', secure: process.env.NODE_ENV === 'production', path: '/' }
const sha256 = (text) => createHash('sha256').update(text).digest('hex')

const readToken = (req) => (req.headers.cookie || '')
  .split(';').map((part) => part.trim())
  .find((part) => part.startsWith(`${COOKIE}=`))?.slice(COOKIE.length + 1)

export async function startSession(res, user) {
  const token = randomBytes(32).toString('hex')
  await Session.create({ tokenHash: sha256(token), user: user._id, expiresAt: new Date(Date.now() + LIFETIME) })
  res.cookie(COOKIE, token, { ...cookieOptions, maxAge: LIFETIME })
}

// Forgets the session this browser is using, if any.
export async function dropSession(req) {
  const token = readToken(req)
  if (token) await Session.deleteOne({ tokenHash: sha256(token) })
}

export async function endSession(req, res) {
  await dropSession(req)
  res.clearCookie(COOKIE, cookieOptions)
}

// Logs a user out everywhere (used when their password changes).
export const endAllSessions = (userId) => Session.deleteMany({ user: userId })

export async function requireLogin(req, res, next) {
  const token = readToken(req)
  const session = token && await Session.findOne({ tokenHash: sha256(token) })
  const user = session && session.expiresAt > new Date() && await User.findById(session.user)
  if (!user) return res.status(401).json({ error: 'Please log in.' })
  req.user = user
  next()
}

export const requireRole = (role) => (req, res, next) => {
  if (req.user.role !== role) return res.status(403).json({ error: 'You are not allowed to do this.' })
  next()
}

// What the browser is allowed to see about a user. Never the password hash.
export const publicUser = (user) => ({ id: String(user._id), name: user.name, email: user.email, role: user.role })

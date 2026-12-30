// One-time setup: creates the HOD from HOD_NAME, HOD_EMAIL and HOD_PASSWORD in .env.
import dns from 'node:dns'
import mongoose from 'mongoose'
import { MONGODB_URI } from './config.js'
import { connectDatabase } from './db.js'
import { User } from './models/User.js'
import { MAX_LENGTH, MIN_LENGTH, hashPassword } from './passwords.js'

dns.setServers(['8.8.8.8', '1.1.1.1']) // same DNS fix as index.js

const name = process.env.HOD_NAME?.trim()
const email = process.env.HOD_EMAIL?.trim().toLowerCase()
const password = process.env.HOD_PASSWORD

async function createHod() {
  if (!name || !email || !password) throw new Error('Set HOD_NAME, HOD_EMAIL and HOD_PASSWORD in server/.env.')
  if (password.length < MIN_LENGTH || password.length > MAX_LENGTH) {
    throw new Error(`HOD_PASSWORD needs at least ${MIN_LENGTH} characters.`)
  }
  await connectDatabase(MONGODB_URI)
  if (mongoose.connection.readyState !== 1) throw new Error('No database connection.')
  await User.init() // make sure the unique indexes exist

  const existing = await User.findOne({ role: 'hod' })
  if (existing) return console.log(`A HOD already exists (${existing.email}). Nothing was changed.`)
  if (await User.findOne({ email })) throw new Error('That email already belongs to another user.')

  await User.create({ name, email, role: 'hod', passwordHash: await hashPassword(password) })
  console.log(`HOD created: ${email}. You can now remove HOD_PASSWORD from .env.`)
}

try {
  await createHod()
} catch (error) {
  console.error(`Setup failed: ${error.message}`)
  process.exitCode = 1
} finally {
  await mongoose.disconnect()
}

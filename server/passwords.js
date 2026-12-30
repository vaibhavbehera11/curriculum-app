// Passwords are only ever stored as salted scrypt hashes.
import { randomBytes, randomInt, scrypt, timingSafeEqual } from 'node:crypto'
import { promisify } from 'node:util'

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

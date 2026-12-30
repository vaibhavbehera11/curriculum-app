// Reads the settings from server/.env.
import { fileURLToPath } from 'node:url'

try {
  process.loadEnvFile(fileURLToPath(new URL('.env', import.meta.url)))
} catch (error) {
  if (error.code !== 'ENOENT') throw error
  console.warn('No server/.env file found. Copy .env.example to .env and fill it in.')
}

export const PORT = Number(process.env.PORT) || 4000
export const MONGODB_URI = process.env.MONGODB_URI?.trim()

import dns from 'node:dns'
import express from 'express'
import { MONGODB_URI, PORT } from './config.js'
import { connectDatabase, isDatabaseConnected } from './db.js'

// Use public DNS servers so the Atlas address can be looked up
dns.setServers(['8.8.8.8', '1.1.1.1'])

const app = express()

app.get('/api/health', async (req, res) => {
  const connected = await isDatabaseConnected()
  res.status(connected ? 200 : 503).json({
    server: 'ok',
    database: connected ? 'connected' : 'disconnected',
  })
})

app.listen(PORT, (error) => {
  if (error) {
    console.error(`Server could not start on port ${PORT}: ${error.message}`)
    process.exit(1)
  }
  console.log(`Server running at http://localhost:${PORT}`)
  connectDatabase(MONGODB_URI)
})
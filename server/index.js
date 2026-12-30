import dns from 'node:dns'
import { app } from './app.js'
import { MONGODB_URI, PORT } from './config.js'
import { connectDatabase } from './db.js'

// Fixes a DNS error when looking up the Atlas address.
dns.setServers(['8.8.8.8', '1.1.1.1'])

app.listen(PORT, (error) => {
  if (error) {
    console.error(`Server could not start on port ${PORT}: ${error.message}`)
    process.exit(1)
  }
  console.log(`Server running at http://localhost:${PORT}`)
  connectDatabase(MONGODB_URI)
})

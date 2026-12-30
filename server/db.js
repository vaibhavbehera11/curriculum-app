// The MongoDB Atlas connection.
import mongoose from 'mongoose'

// Never print the password, even if an error message contains the connection string.
const hidePassword = (text) => text.replace(/\/\/[^@\s/]+@/g, '//<hidden>@')


export async function connectDatabase(uri) {
  if (!uri || uri.includes('<')) {
    console.error('MongoDB connection failed: set MONGODB_URI in server/.env to your own connection string.')
    return
  }
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 })
    console.log(`MongoDB connected (database: ${mongoose.connection.name})`)
    // Only after a first success, report later drops and recoveries.
    mongoose.connection.on('disconnected', () => console.warn('MongoDB disconnected'))
    mongoose.connection.on('reconnected', () => console.log('MongoDB connected again'))
  } catch (error) {
    console.error(`MongoDB connection failed: ${hidePassword(error.message)}`)
    console.error('Check the username and password, and in Atlas > Network Access check that your IP address is allowed.')
    console.error('Then stop the server (Ctrl+C) and start it again.')
  }
}

// Asks the database to reply, so a lost connection is noticed.
export async function isDatabaseConnected() {
  if (mongoose.connection.readyState !== 1) return false
  try {
    await mongoose.connection.db.admin().command({ ping: 1 }, { timeoutMS: 3000 })
    return true
  } catch {
    return false
  }
}

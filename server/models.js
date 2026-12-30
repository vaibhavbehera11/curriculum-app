// The database models: what is stored in MongoDB.
import mongoose from 'mongoose'

// People who can log in
const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, maxlength: 200 },
  passwordHash: { type: String, required: true },
  role: { type: String, required: true, enum: ['hod', 'teacher'] },
}, { timestamps: true })

// The database itself refuses a second HOD.
userSchema.index({ role: 1 }, { unique: true, partialFilterExpression: { role: 'hod' } })

export const User = mongoose.model('User', userSchema)

// Who is logged in right now
const sessionSchema = new mongoose.Schema({
  tokenHash: { type: String, required: true, unique: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  expiresAt: { type: Date, required: true, expires: 0 }, // MongoDB deletes it after this time
})

export const Session = mongoose.model('Session', sessionSchema)

import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, maxlength: 200 },
  passwordHash: { type: String, required: true },
  role: { type: String, required: true, enum: ['hod', 'teacher'] },
}, { timestamps: true })

// The database itself refuses a second HOD.
userSchema.index({ role: 1 }, { unique: true, partialFilterExpression: { role: 'hod' } })

export const User = mongoose.model('User', userSchema)

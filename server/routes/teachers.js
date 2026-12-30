// Everything here is for the HOD only.
import { Router } from 'express'
import mongoose from 'mongoose'
import { endAllSessions, publicUser, requireLogin, requireRole } from '../auth.js'
import { User } from '../models/User.js'
import { generatePassword, hashPassword } from '../passwords.js'

export const teacherRoutes = Router()
teacherRoutes.use(requireLogin, requireRole('hod'))

teacherRoutes.get('/', async (req, res) => {
  const teachers = await User.find({ role: 'teacher' }).sort({ name: 1 })
  res.json({ teachers: teachers.map(publicUser) })
})

teacherRoutes.post('/', async (req, res) => {
  // Only name and email are read. A role sent by the browser is ignored.
  const name = typeof req.body?.name === 'string' ? req.body.name.trim() : ''
  const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : ''
  if (!name || name.length > 100) return res.status(400).json({ error: 'Enter the teacher’s name.' })
  if (email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Enter a valid email address.' })
  }
  if (await User.findOne({ email })) return res.status(409).json({ error: 'That email is already used.' })

  const password = generatePassword()
  const teacher = await User.create({ name, email, role: 'teacher', passwordHash: await hashPassword(password) })
  res.status(201).json({ teacher: publicUser(teacher), password }) // the only time it is sent
})

teacherRoutes.post('/:id/reset-password', async (req, res) => {
  const teacher = mongoose.isValidObjectId(req.params.id)
    && await User.findOne({ _id: req.params.id, role: 'teacher' })
  if (!teacher) return res.status(404).json({ error: 'Teacher not found.' })

  const password = generatePassword()
  teacher.passwordHash = await hashPassword(password)
  await teacher.save()
  await endAllSessions(teacher._id)
  res.json({ teacher: publicUser(teacher), password })
})

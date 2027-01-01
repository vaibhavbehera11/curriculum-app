// Courses. The HOD sees all of them; a teacher sees only those assigned to them.
import express, { Router } from 'express'
import mongoose from 'mongoose'
import { requireLogin, requireRole } from '../auth.js'
import { Course, User } from '../models.js'
import { blankCourse } from '../../src/templates/theory/blankData.js'

export const courseRoutes = Router()
// Log in first, then accept a body larger than the rest of the app allows.
courseRoutes.use(requireLogin, express.json({ limit: '500kb' }))

const hodOnly = requireRole('hod')
const visibleTo = (user) => (user.role === 'hod' ? {} : { assignedTo: user._id, assigned: true })
const notFound = (res) => res.status(404).json({ error: 'Course not found.' })

// True if the value has every field of the model, with the same kinds of value.
function sameShape(value, model) {
  if (typeof model === 'string') return typeof value === 'string'
  if (Array.isArray(model)) return Array.isArray(value) && value.every((item) => sameShape(item, model[0]))
  return !!value && typeof value === 'object' && Object.keys(model).every((key) => sameShape(value[key], model[key]))
}

// Returns what to store, or an error message.
function readData(data) {
  if (!sameShape(data, blankCourse) || data.templateType !== 'theory') return { error: 'The form data is not valid.' }
  const code = data.code.trim()
  const title = data.title.trim()
  if (!code || !title) return { error: 'Enter the course code and title.' }
  return { fields: { data, code, title, academicYear: data.academicYear.trim() } }
}

// The HOD herself or an existing teacher.
const findPerson = (id) => mongoose.isValidObjectId(id) && User.findById(id)

const summary = (c) => ({
  id: String(c._id), code: c.code, title: c.title, academicYear: c.academicYear, assigned: c.assigned,
  teacher: c.assignedTo && { id: String(c.assignedTo._id), name: c.assignedTo.name, email: c.assignedTo.email },
})

courseRoutes.get('/', async (req, res) => {
  const courses = await Course.find(visibleTo(req.user)).select('-data').sort({ code: 1 }).populate('assignedTo', 'name email')
  res.json({ courses: courses.map(summary) })
})

courseRoutes.get('/:id', async (req, res) => {
  const course = mongoose.isValidObjectId(req.params.id)
    && await Course.findOne({ _id: req.params.id, ...visibleTo(req.user) })
  if (!course) return notFound(res)
  res.json({ data: course.data, version: course.version })
})

courseRoutes.post('/', hodOnly, async (req, res) => {
  const { fields, error } = readData(req.body?.data)
  if (error) return res.status(400).json({ error })
  const person = await findPerson(req.body.teacherId)
  if (!person) return res.status(400).json({ error: 'Choose a teacher.' })
  const course = await Course.create({ ...fields, templateType: 'theory', assignedTo: person._id })
  res.status(201).json({ id: String(course._id) })
})

// Saves only if nobody else has saved since this copy was opened.
courseRoutes.post('/:id/save', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return notFound(res)
  const { fields, error } = readData(req.body?.data)
  if (error) return res.status(400).json({ error })
  if (!Number.isInteger(req.body.version)) return res.status(400).json({ error: 'Invalid request.' })

  const filter = { _id: req.params.id, ...visibleTo(req.user) }
  const saved = await Course.findOneAndUpdate(
    { ...filter, version: req.body.version },
    { $set: fields, $inc: { version: 1 } },
    { returnDocument: 'after' },
  )
  if (saved) return res.json({ version: saved.version })
  if (!(await Course.exists(filter))) return notFound(res)
  res.status(409).json({ error: 'Not saved: someone else saved this course after you opened it. Copy your changes, then reopen it.' })
})

// The teacher can be changed only before assigning.
courseRoutes.post('/:id/teacher', hodOnly, async (req, res) => {
  const person = await findPerson(req.body?.teacherId)
  if (!person) return res.status(400).json({ error: 'Choose a teacher.' })
  const course = mongoose.isValidObjectId(req.params.id)
    && await Course.findOneAndUpdate({ _id: req.params.id, assigned: false }, { $set: { assignedTo: person._id } })
  if (!course) return res.status(409).json({ error: 'This course is already assigned or does not exist.' })
  res.json({ ok: true })
})

courseRoutes.post('/:id/assign', hodOnly, async (req, res) => {
  const course = mongoose.isValidObjectId(req.params.id)
    && await Course.findByIdAndUpdate(req.params.id, { $set: { assigned: true } })
  if (!course) return notFound(res)
  res.json({ ok: true })
})

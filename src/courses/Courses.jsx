// The course list. The HOD also creates and assigns courses here.
import { useCallback, useEffect, useState } from 'react'
import CourseForm from './CourseForm.jsx'
import { loadOldDraft } from './storage.js'
import { api, useSubmit } from '../shared/api.js'
import { templates } from '../templates/index.js'

export default function Courses({ user, onDirty, onLoggedOut, children }) {
  const isHod = user.role === 'hod'
  const [openId, setOpenId] = useState(null)
  const [courses, setCourses] = useState(null)
  const [people, setPeople] = useState([user])
  const [loadError, setLoadError] = useState('')

  const load = useCallback(async () => {
    try {
      setCourses((await api('/courses')).courses)
      if (isHod) setPeople([user, ...(await api('/teachers')).teachers])
      setLoadError('')
    } catch (e) {
      if (e.status === 401) onLoggedOut()
      else setLoadError(e.message)
    }
  }, [isHod, user, onLoggedOut])

  useEffect(() => { if (!openId) load() }, [openId, load])

  const [rowError, setRowError] = useState('')
  const post = async (path, body) => {
    setRowError('')
    try {
      await api(path, body)
    } catch (e) {
      setRowError(e.message)
    }
    await load()
  }

  if (openId) return <CourseForm id={openId} onBack={() => setOpenId(null)} onDirty={onDirty} />

  const options = people.map((p) => <option key={p.id} value={p.id}>{p.id === user.id ? `${p.name} (me)` : p.name}</option>)
  const assign = (c) => {
    if (window.confirm(`Assign ${c.code} to ${c.teacher.name}? The teacher cannot be changed afterwards.`)) {
      post(`/courses/${c.id}/assign`, {})
    }
  }
  const mail = (c) => 'https://mail.google.com/mail/?' + new URLSearchParams({
    view: 'cm', fs: '1', to: c.teacher.email,
    su: `Course assigned: ${c.code} ${c.title}`,
    body: `Hello ${c.teacher.name},\n\nYou have been assigned the course ${c.code} ${c.title}.\n\nPlease log in and fill in the details: ${window.location.origin}`,
  })

  return (
    <div className="auth-page">
      <h1>{isHod ? 'Courses' : `Welcome, ${user.name}`}</h1>
      {isHod && <NewCourse options={options} user={user} onCreated={setOpenId} />}
      {(loadError || rowError) && <p className="auth-error">{loadError || rowError}</p>}
      {courses?.length === 0 && <p>{isHod ? 'No courses yet. Create one above.' : 'No courses are assigned to you yet.'}</p>}
      {courses?.length > 0 && (
        <table className="auth-table">
          <thead><tr><th>Course</th><th>Year</th>{isHod && <th>Teacher</th>}<th>Actions</th></tr></thead>
          <tbody>
            {courses.map((c) => (
              <tr key={c.id}>
                <td>{c.code} {c.title}</td>
                <td>{c.academicYear}</td>
                {isHod && (
                  <td>
                    {c.assigned ? c.teacher?.name : (
                      <select aria-label={`Teacher for ${c.code}`} value={c.teacher?.id} onChange={(e) => post(`/courses/${c.id}/teacher`, { teacherId: e.target.value })}>
                        {options}
                      </select>
                    )}
                  </td>
                )}
                <td>
                  <span className="auth-row">
                    <button type="button" onClick={() => setOpenId(c.id)}>Open</button>
                    {isHod && !c.assigned && <button type="button" onClick={() => assign(c)}>Assign</button>}
                    {isHod && c.assigned && c.teacher && c.teacher.id !== user.id && (
                      <a className="auth-button" href={mail(c)} target="_blank" rel="noopener noreferrer">Email teacher</a>
                    )}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {children}
    </div>
  )
}

function NewCourse({ options, user, onCreated }) {
  const [form, setForm] = useState({ teacherId: user.id, code: '', title: '', academicYear: '', templateType: 'theory' })
  const [useDraft, setUseDraft] = useState(false)
  const oldDraft = loadOldDraft()
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  const create = useSubmit(async () => {
    const { teacherId, templateType, code, title, academicYear } = form
    const { blank } = templates[templateType]
    const start = useDraft ? { ...blank, ...oldDraft } : blank
    const data = { ...start, templateType, code, title, academicYear }
    onCreated((await api('/courses', { teacherId, data })).id)
  })

  return (
    <form className="auth-card auth-row" onSubmit={create.submit}>
      <label>Teacher<select value={form.teacherId} onChange={set('teacherId')}>{options}</select></label>
      <label>Course code<input value={form.code} onChange={set('code')} maxLength={50} required /></label>
      <label>Course title<input value={form.title} onChange={set('title')} maxLength={200} required /></label>
      <label>Academic year<input value={form.academicYear} onChange={set('academicYear')} maxLength={20} placeholder="2026-27" required /></label>
      <label>Template
        <select value={form.templateType} onChange={set('templateType')}>
          {Object.entries(templates).map(([key, t]) => <option key={key} value={key}>{t.name}</option>)}
        </select>
      </label>
      {oldDraft && (
        <span><input type="checkbox" id="old-draft" style={{ display: 'inline', width: 'auto' }} checked={useDraft} onChange={(e) => setUseDraft(e.target.checked)} /> <label htmlFor="old-draft" style={{ display: 'inline' }}>Start from my old browser draft</label></span>
      )}
      <button disabled={create.busy}>Create course</button>
      {create.error && <p className="auth-error">{create.error}</p>}
    </form>
  )
}

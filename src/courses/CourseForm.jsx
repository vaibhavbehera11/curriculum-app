import { useEffect, useState } from 'react'
import { loadCourse, saveCourse } from './storage.js'
import { useSubmit } from '../shared/api.js'
import { templates } from '../templates/index.js'

export default function CourseForm({ id, onBack, onDirty }) {
  const [course, setCourse] = useState(null) // null until loading has finished
  const [saved, setSaved] = useState(null) // the copy that is in the database
  const [version, setVersion] = useState(0)
  const [loadError, setLoadError] = useState('')
  const dirty = course !== saved

  useEffect(() => {
    loadCourse(id).then(
      (found) => {
        setCourse(found.data)
        setSaved(found.data)
        setVersion(found.version)
      },
      (e) => setLoadError(e.message),
    )
  }, [id])

  useEffect(() => {
    onDirty(dirty)
    if (!dirty) return
    const warn = (e) => {
      e.preventDefault()
      e.returnValue = ''
    }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty, onDirty])

  useEffect(() => () => onDirty(false), [onDirty])

  useEffect(() => {
    if (!course) return
    const before = document.title
    document.title = `${course.code} ${course.title}` // default PDF file name
    return () => { document.title = before }
  }, [course])

  // Typed text stays on screen if saving fails.
  const save = useSubmit(async () => {
    const sending = course
    try {
      setVersion((await saveCourse(id, sending, version)).version)
    } catch (e) {
      if (e.status === 401) throw new Error('You are logged out. Log in again in a new tab, then click Save here.')
      throw e
    }
    setSaved(sending)
  })

  // Apply one change to a copy of the course.
  const edit = (change) => setCourse((current) => {
    const draft = structuredClone(current)
    change(draft)
    return draft
  })

  const back = () => {
    if (!dirty || window.confirm('Leave without saving your changes?')) onBack()
  }

  const template = course && templates[course.templateType]
  if (!template) {
    return (
      <header className="toolbar">
        <button onClick={onBack}>Back</button>
        <span>{loadError || 'Loading…'}</span>
      </header>
    )
  }

  const { Document } = template
  const problems = template.warnings(course)

  return (
    <>
      <header className="toolbar no-print">
        <button onClick={back}>Back</button>
        <button onClick={save.submit} disabled={save.busy || !dirty}>Save</button>
        <button onClick={() => window.print()}>Export PDF</button>
        <span role="status">{save.error || (dirty ? 'Unsaved changes' : 'Saved')}</span>
      </header>

      {problems.length > 0 && (
        <ul className="warnings no-print">{problems.map((w) => <li key={w}>{w}</li>)}</ul>
      )}

      <div className="sheet">
        <Document course={course} edit={edit} />
      </div>
    </>
  )
}

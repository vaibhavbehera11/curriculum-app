import { useEffect, useState } from 'react'
import { loadCourse, saveCourse } from './storage.js'
import { templates } from '../templates/index.js'

export default function CourseForm() {
  const [course, setCourse] = useState(null) // null until loading has finished
  const [status, setStatus] = useState('Draft saved')

  useEffect(() => {
    loadCourse().then((saved) => setCourse(saved || templates.theory.sample))
  }, [])

  useEffect(() => {
    if (!course) return // never save before the saved draft has been loaded
    saveCourse(course).then(
      () => setStatus('Draft saved'),
      () => setStatus('Could not save draft'),
    )
    document.title = `${course.code} ${course.title}` // default PDF file name
  }, [course])

  // Apply one change to a copy of the course.
  const edit = (change) => setCourse((current) => {
    const draft = structuredClone(current)
    change(draft)
    return draft
  })

  if (!course) return null

  const template = templates[course.templateType]
  const reset = () => {
    if (window.confirm('Replace your draft with the sample data?')) setCourse((template || templates.theory).sample)
  }

  // A draft from a template this version does not have: leave it untouched unless the user resets.
  if (!template) {
    return (
      <header className="toolbar">
        <button onClick={reset}>Reset to sample</button>
        <span>This draft uses an unknown template: {course.templateType}</span>
      </header>
    )
  }

  const { Document } = template
  const problems = template.warnings(course)

  return (
    <>
      <header className="toolbar no-print">
        <button onClick={() => window.print()}>Export PDF</button>
        <button onClick={reset}>Reset to sample</button>
        <span>Click any yellow box to type. {status}</span>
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

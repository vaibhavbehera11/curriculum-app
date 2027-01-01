// Decides which screen to show. The server tells us who is logged in and their role.
import { useCallback, useEffect, useRef, useState } from 'react'
import Courses from './courses/Courses.jsx'
import { api } from './shared/api.js'
import './shared/screens.css'
import HodDashboard from './hod/HodDashboard.jsx'
import Login from './login/Login.jsx'
import TeacherPage from './teacher/TeacherPage.jsx'

export default function Root() {
  const [user, setUser] = useState(undefined) // undefined = still checking, null = logged out
  const [notice, setNotice] = useState('')
  const [page, setPage] = useState('teachers')

  const dirty = useRef(false) // true while a course has unsaved changes
  const setDirty = useCallback((value) => { dirty.current = value }, [])
  const canLeave = () => !dirty.current || window.confirm('Leave without saving your changes?')
  const show = (next) => {
    if (next !== page && canLeave()) setPage(next)
  }

  useEffect(() => {
    api('/auth/me').then(
      (data) => setUser(data.user),
      (error) => {
        if (error.status !== 401) setNotice(error.message)
        setUser(null)
      },
    )
  }, [])

  const login = (next) => {
    setNotice('')
    setPage('teachers')
    setUser(next)
  }
  const loggedOut = useCallback(() => setUser(null), [])
  const logout = async () => {
    if (!canLeave()) return
    try {
      await api('/auth/logout', {})
      setUser(null)
    } catch (error) {
      window.alert(`Could not log out. ${error.message}`)
    }
  }

  if (user === undefined) return null
  if (!user) return <Login onLogin={login} notice={notice} />

  const isHod = user.role === 'hod'
  return (
    <>
      <nav className="auth-nav no-print">
        {isHod && (
          <>
            <button type="button" aria-pressed={page === 'teachers'} onClick={() => show('teachers')}>Teachers</button>
            <button type="button" aria-pressed={page === 'courses'} onClick={() => show('courses')}>Courses</button>
          </>
        )}
        <span>{user.name}</span>
        <button type="button" onClick={logout}>Log out</button>
      </nav>
      {!isHod && <TeacherPage user={user} onDirty={setDirty} onLoggedOut={loggedOut} />}
      {isHod && page === 'teachers' && <HodDashboard onLoggedOut={loggedOut} />}
      {isHod && page === 'courses' && (
        <main><Courses user={user} onDirty={setDirty} onLoggedOut={loggedOut} /></main>
      )}
    </>
  )
}

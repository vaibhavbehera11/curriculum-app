// Decides which screen to show. The server tells us who is logged in and their role.
import { useCallback, useEffect, useState } from 'react'
import App from '../App.jsx'
import { api } from './api.js'
import './auth.css'
import HodDashboard from './HodDashboard.jsx'
import Login from './Login.jsx'
import TeacherPage from './TeacherPage.jsx'

export default function Root() {
  const [user, setUser] = useState(undefined) // undefined = still checking, null = logged out
  const [notice, setNotice] = useState('')
  const [page, setPage] = useState('teachers')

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
            <button type="button" aria-pressed={page === 'teachers'} onClick={() => setPage('teachers')}>Teachers</button>
            <button type="button" aria-pressed={page === 'form'} onClick={() => setPage('form')}>Course form</button>
          </>
        )}
        <span>{user.name}</span>
        <button type="button" onClick={logout}>Log out</button>
      </nav>
      {!isHod && <TeacherPage user={user} />}
      {isHod && page === 'teachers' && <HodDashboard onLoggedOut={loggedOut} />}
      {isHod && page === 'form' && <App />}
    </>
  )
}

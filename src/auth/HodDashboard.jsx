import { useCallback, useEffect, useState } from 'react'
import { api } from './api.js'
import ChangePassword from './ChangePassword.jsx'
import NewPassword from './NewPassword.jsx'
import { useSubmit } from './useSubmit.js'

export default function HodDashboard({ onLoggedOut }) {
  const [teachers, setTeachers] = useState(null)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [secret, setSecret] = useState(null) // { teacher, password }
  const [loadError, setLoadError] = useState('')

  const failed = useCallback((e) => {
    if (e.status === 401) onLoggedOut()
    throw e
  }, [onLoggedOut])

  const load = useCallback(async () => {
    setTeachers((await api('/teachers').catch(failed)).teachers)
  }, [failed])

  useEffect(() => { load().catch((e) => setLoadError(e.message)) }, [load])

  const add = useSubmit(async () => {
    setSecret(await api('/teachers', { name, email }).catch(failed))
    setName('')
    setEmail('')
    await load()
  })

  const [resetting, setResetting] = useState(null)
  const reset = useSubmit(async () => {
    setSecret(await api(`/teachers/${resetting.id}/reset-password`, {}).catch(failed))
    setResetting(null)
  })

  return (
    <main className="auth-page">
      <h1>Teachers</h1>

      {secret && <NewPassword key={secret.password} {...secret} onClose={() => setSecret(null)} />}

      <form className="auth-card auth-row" onSubmit={add.submit}>
        <label>Name<input value={name} onChange={(e) => setName(e.target.value)} maxLength={100} required /></label>
        <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
        <button disabled={add.busy}>Add teacher</button>
        {add.error && <p className="auth-error">{add.error}</p>}
      </form>

      {loadError && <p className="auth-error">{loadError}</p>}
      {reset.error && <p className="auth-error">{reset.error}</p>}
      {teachers && teachers.length === 0 && <p>No teachers yet.</p>}
      {teachers && teachers.length > 0 && (
        <table className="auth-table">
          <thead><tr><th>Name</th><th>Email</th><th>Password</th></tr></thead>
          <tbody>
            {teachers.map((t) => (
              <tr key={t.id}>
                <td>{t.name}</td>
                <td>{t.email}</td>
                <td>
                  {resetting?.id === t.id ? (
                    <span className="auth-row">
                      The old one will stop working.
                      <button type="button" disabled={reset.busy} onClick={reset.submit}>Yes, reset</button>
                      <button type="button" onClick={() => setResetting(null)}>Cancel</button>
                    </span>
                  ) : (
                    <button type="button" onClick={() => setResetting(t)}>Reset password</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <ChangePassword />
    </main>
  )
}

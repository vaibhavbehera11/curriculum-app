import { useState } from 'react'
import { api } from './api.js'
import { useSubmit } from './useSubmit.js'

const empty = { currentPassword: '', newPassword: '', repeat: '' }

export default function ChangePassword() {
  const [form, setForm] = useState(empty)
  const [done, setDone] = useState(false)
  const { busy, error, submit } = useSubmit(async () => {
    setDone(false)
    if (form.newPassword !== form.repeat) throw new Error('The two new passwords do not match.')
    await api('/auth/password', { currentPassword: form.currentPassword, newPassword: form.newPassword })
    setForm(empty)
    setDone(true)
  })
  const field = (key, label, autoComplete) => (
    <label>{label}
      <input type="password" value={form[key]} autoComplete={autoComplete} required
        minLength={key === 'currentPassword' ? undefined : 8}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
    </label>
  )

  return (
    <details className="auth-card">
      <summary>Change my password</summary>
      <form onSubmit={submit}>
        {field('currentPassword', 'Current password', 'current-password')}
        {field('newPassword', 'New password (8 or more characters)', 'new-password')}
        {field('repeat', 'New password again', 'new-password')}
        {error && <p className="auth-error">{error}</p>}
        {done && <p className="auth-ok">Password changed.</p>}
        <button disabled={busy}>Change password</button>
      </form>
    </details>
  )
}

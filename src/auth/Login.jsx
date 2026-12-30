import { useState } from 'react'
import { api } from './api.js'
import { useSubmit } from './useSubmit.js'

export default function Login({ onLogin, notice }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { busy, error, submit } = useSubmit(async () => onLogin((await api('/auth/login', { email, password })).user))

  return (
    <main className="auth-page auth-narrow">
      <h1>Log in</h1>
      {notice && <p className="auth-error">{notice}</p>}
      <form onSubmit={submit}>
        <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" required /></label>
        <label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" required /></label>
        {error && <p className="auth-error">{error}</p>}
        <button disabled={busy}>Log in</button>
      </form>
    </main>
  )
}

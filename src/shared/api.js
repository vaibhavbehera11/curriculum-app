import { useState } from 'react'

// Calls to the server. Vite forwards /api to it (see vite.config.js).
export async function api(path, body) {
  let response
  try {
    response = await fetch(`/api${path}`, body === undefined ? undefined : {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
    })
  } catch {
    throw new Error('Cannot reach the server. Is it running?')
  }
  const data = await response.json().catch(() => null)
  if (!response.ok || !data) {
    const error = new Error(data?.error || 'Cannot reach the server. Is it running?')
    error.status = response.status
    throw error
  }
  return data
}

// Runs a form or button action, keeping track of "busy" and any error message.
export function useSubmit(action) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const submit = async (event) => {
    event?.preventDefault()
    setBusy(true)
    setError('')
    try {
      await action()
    } catch (e) {
      setError(e.message)
    } finally {
      setBusy(false)
    }
  }
  return { busy, error, submit }
}

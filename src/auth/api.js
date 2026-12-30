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

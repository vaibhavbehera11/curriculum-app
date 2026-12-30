import { useState } from 'react'

// A generated password, shown once. It is forgotten when this box is closed.
export default function NewPassword({ teacher, password, onClose }) {
  const [copied, setCopied] = useState('')
  const details = `Login page: ${window.location.origin}\nEmail: ${teacher.email}\nPassword: ${password}`
  const body = `Hello ${teacher.name},\n\nHere are your login details:\n\n${details}\n\nPlease change your password after you log in.`
  const gmail = 'https://mail.google.com/mail/?' + new URLSearchParams({
    view: 'cm', fs: '1', to: teacher.email, su: 'Your login details', body,
  })

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(details)
      setCopied('Copied.')
    } catch {
      setCopied('Could not copy. Select the text and copy it yourself.')
    }
  }

  return (
    <section className="auth-card auth-secret">
      <h2>Password for {teacher.name}</h2>
      <p>It is shown only now. Email or copy it before closing.</p>
      <pre>{details}</pre>
      <div className="auth-row">
        <a className="auth-button" href={gmail} target="_blank" rel="noopener noreferrer">Email login details</a>
        <button type="button" onClick={copy}>Copy</button>
        <button type="button" onClick={onClose}>Close</button>
        <span>{copied}</span>
      </div>
    </section>
  )
}

import ChangePassword from '../login/ChangePassword.jsx'

export default function TeacherPage({ user }) {
  return (
    <main className="auth-page">
      <h1>Welcome, {user.name}</h1>
      <ChangePassword />
    </main>
  )
}

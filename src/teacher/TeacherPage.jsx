import Courses from '../courses/Courses.jsx'
import ChangePassword from '../login/ChangePassword.jsx'

export default function TeacherPage({ user, onDirty, onLoggedOut }) {
  return (
    <main>
      <Courses user={user} onDirty={onDirty} onLoggedOut={onLoggedOut}>
        <ChangePassword />
      </Courses>
    </main>
  )
}

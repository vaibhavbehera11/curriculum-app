// All saving and loading goes through here. It uses the browser's localStorage for now;
// the functions are async so a backend can replace their insides later.
const STORAGE_KEY = 'curriculum-draft-v1'

// The saved course, or null if there is none (or it cannot be read).
// Courses saved before templates existed have no templateType: they are theory courses.
export async function loadCourse() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return saved && { ...saved, templateType: saved.templateType || 'theory' }
  } catch {
    return null
  }
}

// Rejects if the browser refuses to save.
export async function saveCourse(course) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(course))
}

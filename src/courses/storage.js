// All course saving and loading goes through here.
import { api } from '../shared/api.js'

export const loadCourse = (id) => api(`/courses/${id}`) // { data, version }
export const saveCourse = (id, data, version) => api(`/courses/${id}/save`, { data, version }) // { version }

// The draft this browser kept before courses were saved in MongoDB. Never deleted.
export function loadOldDraft() {
  try {
    return JSON.parse(localStorage.getItem('curriculum-draft-v1'))
  } catch {
    return null
  }
}

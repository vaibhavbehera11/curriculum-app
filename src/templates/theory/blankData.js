// An empty theory course. It has one row of each kind, ready to type in.
// The server also uses it to check the shape of what is saved.
import { OUTCOMES } from './outcomes.js'

export const blankCourse = {
  templateType: 'theory', academicYear: '', title: '', code: '', category: '', semester: '',
  prerequisite: '', knowledge: '', skills: '', attitude: '',
  cos: [{ text: '', bloom: '', map: OUTCOMES.map(() => '-') }],
  scheme: { theoryHours: '', tutorialHours: '', theoryCredits: '', tutorialCredits: '', ca: '', mse: '', endSem: '', termWork: '' },
  pedagogies: '',
  modules: [{ title: '', co: '', hours: '', lectures: '', marks: '', u: '-', ap: '-', an: '-', los: [{ text: '', topics: '' }] }],
  selfLearning: [{ text: '', hours: '', co: '' }],
  books: [{ title: '', authors: '', publisher: '' }],
  online: [{ name: '', description: '' }],
}

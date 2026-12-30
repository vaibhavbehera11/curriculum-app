// The theory course form. The shared styles must be imported before its own.
import '../../shared/document.css'
import './theory.css'
import { warnings } from './checks.js'
import { sampleCourse } from './sampleData.js'
import TheoryDocument from './TheoryDocument.jsx'

export default { name: 'Theory course', Document: TheoryDocument, sample: sampleCourse, warnings }

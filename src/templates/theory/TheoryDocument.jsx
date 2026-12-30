import { average, num, orDash, sum } from '../../shared/calc.js'
import { Btn, T } from '../../shared/Editable.jsx'
import { lines, remove } from '../../shared/lists.js'
import { Heading, Table } from '../../shared/Table.jsx'
import { OUTCOMES } from './sampleData.js'

const blankLo = { text: '', topics: '' }
const blankModule = { title: '', co: '', hours: '', lectures: '', marks: '', u: '-', ap: '-', an: '-', los: [blankLo] }
// In section J the CO and hours columns look merged, but are separate rows with the
// lines between them hidden. The pedagogy column is one merged cell, so its list
// starts at the top of the column.
function learningRows(modules) {
  return modules.flatMap((m, i) => [
    { m, i, title: true },
    ...m.los.map((lo, j) => ({ m, i, lo, j })),
  ])
}

const join = (above, below) => `${above ? 'open-top' : ''} ${below ? 'open-bottom' : ''}`

function LearningTable({ course, edit }) {
  const rows = learningRows(course.modules)
  const pedagogies = lines(course.pedagogies)

  return (
    <>
      <Heading letter="J" text="Learning Outcome (LOs) and Units:" print={[14.3, 153.4]} />
      <Table widths={[104, 150, 62, 65, 80]} print={[37.8, 53.7, 22.8, 23.3, 29.4]} className="lo">
        <tr className="lo-head">
          <th>Learning Outcome (LO) /</th>
          <th>Module</th>
          <th>Course Outcome</th>
          <th className="c">Proposed Teaching Learning Hours<br />(Lectures)</th>
          <th>Suggestive Teaching-Learning Pedagogies</th>
        </tr>
        {rows.map((row, r) => {
          const { m, i, lo, j, title } = row
          // CO and hours sit in the middle LO row of their module.
          const middle = !title && j === Math.floor((m.los.length - 1) / 2)
          const above = !title && j > 0
          const below = !title && j < m.los.length - 1

          return (
            <tr key={`${i}-${title ? 't' : j}`} className={title ? 'module-row' : ''}>
              {title ? (
                    <th colSpan={2} className="j">
                      Module {i + 1}: <T label="Module title" value={m.title} onChange={(v) => edit((d) => { d.modules[i].title = v })} />
                      <div className="no-print">
                        <Btn onClick={() => edit((d) => { d.modules[i].los.push({ ...blankLo }) })}>+ LO</Btn>
                        <Btn onClick={() => edit((d) => { remove(d.modules, i, `Module ${i + 1}`) })}>Remove module</Btn>
                      </div>
                    </th>
              ) : (
                <>
                      <td className="j">
                        <T block label="Learning outcome" value={lo.text} onChange={(v) => edit((d) => { d.modules[i].los[j].text = v })} />
                        <div className="no-print">
                          <Btn onClick={() => edit((d) => { remove(d.modules[i].los, j, 'this LO') })}>Remove LO</Btn>
                        </div>
                      </td>
                      <td className="j">
                        <div className="no-print">
                          <T block label="Topics, one per line" value={lo.topics} onChange={(v) => edit((d) => { d.modules[i].los[j].topics = v })} />
                        </div>
                        <div className="print-only">
                          {lines(lo.topics).map((topic, k, all) => (
                            <div key={k} className={k < all.length - 1 ? 'stretch' : ''}>{topic}</div>
                          ))}
                        </div>
                      </td>
                </>
              )}
              <td className={`c ${join(above, below)}`}>
                {middle && <T label="CO" value={m.co} onChange={(v) => edit((d) => { d.modules[i].co = v })} />}
              </td>
              <td className={`c ${join(above, below)}`}>
                {middle && <T label="Hours" value={m.hours} onChange={(v) => edit((d) => { d.modules[i].hours = v })} />}
              </td>
              {r === 0 && (
                <td rowSpan={rows.length} className="ped">
                  <div className="print-only">{pedagogies.map((p, k) => <p key={k}>{p}</p>)}</div>
                  <div className="no-print">
                    <T block label="Pedagogies, one per line" value={course.pedagogies} onChange={(v) => edit((d) => { d.pedagogies = v })} />
                  </div>
                </td>
              )}
            </tr>
          )
        })}
      </Table>
      <Btn onClick={() => edit((d) => { d.modules.push(structuredClone(blankModule)) })}>+ Add module</Btn>
    </>
  )
}

export default function TheoryDocument({ course: c, edit }) {
  // A field bound to one value in the course.
  const f = (obj, key, label, set) => <T label={label} value={obj[key]} onChange={(v) => edit((d) => { set(d)[key] = v })} />
  const top = (key, label) => f(c, key, label, (d) => d)
  const sc = (key) => f(c.scheme, key, key, (d) => d.scheme)
  const s = c.scheme
  const isa = num(s.ca) + num(s.mse)
  const m = c.modules

  return (
    <div className="doc">
      <Table widths={[32, 318, 106]} print={[11.6, 115.1, 38.4]} className="info">
        <tr className="r1"><th className="c">A)</th><td><b>Course Title:</b>&nbsp; {top('title', 'Course title')}</td><th className="c">A.Y. {top('academicYear', 'Year')}</th></tr>
        <tr className="r2">
          <th className="c">B)</th><td><b>Course Code:</b> {top('code', 'Course code')}</td>
          <td rowSpan={4} className="c"><img src="/logo.jpg" alt="TIMSCDR logo" /></td>
        </tr>
        <tr className="r2"><th className="c">C)</th><td><b>Course Category:</b> {top('category', 'Category')}</td></tr>
        <tr className="r2"><th className="c">D)</th><td><b>Semester:</b> {top('semester', 'Semester')}</td></tr>
        <tr><th className="c">E)</th><td className="j pre"><b>Prerequisite Course (If any): –</b>&nbsp; {top('prerequisite', 'Prerequisite')}</td></tr>
        <tr>
          <th className="c">F)</th>
          <td colSpan={2} className="j desc">
            <p><b>Course Description &amp; Industry Relevance:</b></p>
            <p><b>Knowledge</b> - {top('knowledge', 'Knowledge')}</p>
            <p><b>Skills</b> - {top('skills', 'Skills')}</p>
            <p><b>Attitude</b> - {top('attitude', 'Attitude')}</p>
          </td>
        </tr>
      </Table>

      <Table widths={[42, 345, 69]} print={[15.3, 124.9, 24.9]} className="cos">
        <tr><th className="c">G)</th><th>Course Outcomes (COs): At the end of this course, learners will be able to:</th><th>Bloom’s Level</th></tr>
        {c.cos.map((co, i) => (
          <tr key={i}>
            <th className="c">CO{i + 1}<div className="no-print"><Btn title={`Remove CO${i + 1}`} onClick={() => edit((d) => { remove(d.cos, i, `CO${i + 1}`) })}>✕</Btn></div></th>
            <td>{f(co, 'text', 'Course outcome', (d) => d.cos[i])}</td>
            <td>{f(co, 'bloom', 'Level', (d) => d.cos[i])}</td>
          </tr>
        ))}
      </Table>

      <Btn onClick={() => edit((d) => { d.cos.push({ text: '', bloom: '', map: OUTCOMES.map(() => '-') }) })}>+ Add CO</Btn>

      <Table widths={[34, 33, 32, 43, 35, 34, 35, 35, 47, 42, 45, 45]} print={[12.2, 12.2, 11.4, 15.6, 12.7, 12.4, 12.7, 12.7, 16.9, 15.1, 16.4, 16.1]} className="matrix">
        <tr className="m-title"><th className="c">H)</th><th colSpan={11}>Course Articulation Matric</th></tr>
        <tr className="m-group"><td /><td colSpan={8} className="c">Program Outcomes</td><td colSpan={3} className="c">Program Specific Outcomes</td></tr>
        <tr className="m-names"><td>POs/<br />PSO</td>{OUTCOMES.map((o) => <td key={o} className="c">{o}</td>)}</tr>
        {c.cos.map((co, i) => (
          <tr key={i} className="m-row"><th className="c">CO{i + 1}</th>{co.map.map((v, k) => (
              <td key={k} className="c">
                <select className="no-print" aria-label={`CO${i + 1} ${OUTCOMES[k]}`} value={v} onChange={(e) => edit((d) => { d.cos[i].map[k] = e.target.value })}>
                  {['-', '1', '2', '3'].map((o) => <option key={o}>{o}</option>)}
                </select>
                <span className="print-only">{v}</span>
              </td>
            ))}</tr>
        ))}
        <tr className="m-avg">
          <th className="c">Ave<br />rage</th>
          {OUTCOMES.map((o, k) => <td key={o} className="mid c">{average(c.cos.map((co) => co.map[k]))}</td>)}
        </tr>
      </Table>

      <Heading letter="I" text="Scheme of Learning, Teaching and Assessment" print={[13, 154]} />

      <Table widths={[92, 62, 82, 76, 70, 80]} print={[33.3, 22.5, 29.9, 27.5, 25.1, 29.1]} className="scheme">
        <tr><th colSpan={3}>Teaching Scheme:<br />Contact Hours (Per Week)</th><th colSpan={3} className="mid">Credits Assigned</th></tr>
        <tr>{['Theory', 'Tutorial', 'Total', 'Theory', 'Tutorial', 'Total'].map((h, i) => <th key={i}>{h}</th>)}</tr>
        <tr>
          <td>{sc('theoryHours')}</td><td>{sc('tutorialHours')}</td><td>{orDash(num(s.theoryHours) + num(s.tutorialHours))}</td>
          <td>{sc('theoryCredits')}</td><td>{sc('tutorialCredits')}</td><td>{orDash(num(s.theoryCredits) + num(s.tutorialCredits))}</td>
        </tr>
        <tr><th colSpan={6}>Examination Scheme (Marks)</th></tr>
        <tr>
          <th colSpan={3}>In-Semester Assessment (ISA)</th>
          <th rowSpan={2} className="mid">End Sem.<br />Examination</th>
          <th rowSpan={2} className="mid">Term<br />Work</th>
          <th rowSpan={2} className="mid">Total<br />(Marks)</th>
        </tr>
        <tr><th className="mid">Continuous Assessment (CA)</th><th className="mid">MSE</th><th className="mid">Total (ISA)<br />(CA + MSE)</th></tr>
        <tr className="marks">
          <td>{sc('ca')}</td><td>{sc('mse')}</td><td>{orDash(isa)}</td><td>{sc('endSem')}</td><td>{sc('termWork')}</td>
          <td>{orDash(isa + num(s.endSem) + num(s.termWork))}</td>
        </tr>
      </Table>

      <LearningTable course={c} edit={edit} />

      <Table widths={[45, 325, 46, 44]} print={[16.1, 118, 16.7, 15.9]} className="self">
        <tr className="self-head"><th className="c">K)</th><th>Suggested activities in addition to Theory / Cognitive Contents for Self-learning</th><th>No. of hours</th><th className="c">COs</th></tr>
        {c.selfLearning.map((a, i) => (
          <tr key={i}>
            <td>SL{i + 1}<div className="no-print"><Btn title={`Remove SL${i + 1}`} onClick={() => edit((d) => { remove(d.selfLearning, i, `SL${i + 1}`) })}>✕</Btn></div></td>
            <td>{f(a, 'text', 'Activity', (d) => d.selfLearning[i])}</td>
            <td className="c">{f(a, 'hours', 'Hours', (d) => d.selfLearning[i])}</td>
            <td className="c">{f(a, 'co', 'CO', (d) => d.selfLearning[i])}</td>
          </tr>
        ))}
      </Table>

      <Btn onClick={() => edit((d) => { d.selfLearning.push({ text: '', hours: '1', co: '' }) })}>+ Add activity</Btn>

      <Heading letter="L" text="Suggested Session hrs. and Assessment Marks weightage" print={[15.3, 148.1]} />

      <Table widths={[59, 72, 66, 71, 70, 61, 50]} print={[21.4, 25.9, 24.1, 25.9, 25.1, 22.2, 18.3]} className="weight">
        <tr><th>Unit Title</th><th /><th /><th>Unit wise</th><th colSpan={3}>Blooms Taxonomy Level</th></tr>
        <tr>
          <th rowSpan={2} />
          <th rowSpan={2}>Proposed<br />Teaching<br />Learning<br />Hours<br />(Lectures)</th>
          <th rowSpan={2}>Aligned<br />COs<br />Number(s)</th>
          <th rowSpan={2}>Proposed<br />Marks<br />Weightage</th>
          <th colSpan={3}>Tentative marks weightage</th>
        </tr>
        <tr><th>Understan<br />d<br />(U)</th><th>Apply<br />(AP)</th><th>Analyse<br />(A)</th></tr>
        {m.map((x, i) => (
          <tr key={i} className="w-row"><td>Module {i + 1}</td>{['lectures', 'co', 'marks', 'u', 'ap', 'an'].map((key) => <td key={key}>{f(x, key, key, (d) => d.modules[i])}</td>)}</tr>
        ))}
        <tr className="w-total">
          <th>Total</th><th>{sum(m.map((x) => x.lectures))}</th><th />
          <th>{sum(m.map((x) => x.marks))} Marks</th>
          <th>{sum(m.map((x) => x.u))}</th><th>{sum(m.map((x) => x.ap))}</th><th>{sum(m.map((x) => x.an))}</th>
        </tr>
      </Table>
      <p className="note"><b>Note:</b> This weightage of marks can also be used to design class test questions for Continuous Assessment (CA).</p>

      <Heading letter="N" text="Suggested Learning Resources:" print={[13.8, 148.9]} />

      <Table widths={[39, 168, 109, 131]} print={[14.3, 61.1, 39.4, 47.1]} className="res">
        <tr className="res-title"><th colSpan={4}>Books, Workbooks, Reference Books</th></tr>
        <tr className="col-head"><th className="c">Sr.<br />No.</th><th className="c">Titles</th><th className="c">Author(s)</th><th className="c">Publisher and Edition<br />with ISBN</th></tr>
        {c.books.map((b, i) => (
          <tr key={i}><td className="c">
              {i + 1}
              <div className="no-print">
                <Btn title={`Remove book ${i + 1}`} onClick={() => edit((d) => { remove(d.books, i, `book ${i + 1}`) })}>✕</Btn>
              </div>
            </td>
            {['title', 'authors', 'publisher'].map((key) => <td key={key} className="j">{f(b, key, key, (d) => d.books[i])}</td>)}</tr>
        ))}
      </Table>

      <Btn onClick={() => edit((d) => { d.books.push({ title: '', authors: '', publisher: '' }) })}>+ Add book</Btn>
      <p className="note"><b>Note:</b> Only the available and the latest editions are proposed, and teachers may use other books as required.</p>

      <Table widths={[39, 204, 205]} print={[14.6, 73.8, 74.3]} className="res online">
        <tr className="res-title"><th colSpan={3}>Online Educational Resources</th></tr>
        <tr className="col-head"><th>Sr.<br />No.</th><th className="j">Online WEB Link/Portal/MOOCs educational Videos</th><th className="j">A brief description of learning the resource.</th></tr>
        {c.online.map((o, i) => (
          <tr key={i}>
            <td>{i + 1}<div className="no-print"><Btn title={`Remove resource ${i + 1}`} onClick={() => edit((d) => { remove(d.online, i, `resource ${i + 1}`) })}>✕</Btn></div></td>
            <td className="j">{f(o, 'name', 'Resource', (d) => d.online[i])}</td>
            <td className="j">{f(o, 'description', 'Description', (d) => d.online[i])}</td>
          </tr>
        ))}
      </Table>
      <Btn onClick={() => edit((d) => { d.online.push({ name: '', description: '' }) })}>+ Add resource</Btn>
      <p className="note last"><b>Note:</b> Only freely available online resources are proposed, and teachers may suggest other online resources as required</p>
    </div>
  )
}

import { num, sum } from '../../shared/helpers.js'

export function warnings(c) {
  const list = []
  const hours = sum(c.modules.map((m) => m.hours))
  const lectures = sum(c.modules.map((m) => m.lectures))
  if (hours !== lectures) list.push(`Hours do not match: section J totals ${hours}, section L totals ${lectures}.`)
  c.modules.forEach((m, i) => {
    const split = sum([m.u, m.ap, m.an])
    if (split !== num(m.marks)) list.push(`Module ${i + 1}: U + AP + A = ${split}, but weightage is ${num(m.marks)}.`)
  })
  return list
}

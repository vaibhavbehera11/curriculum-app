export const num = (v) => parseFloat(v) || 0
export const sum = (list) => list.reduce((total, v) => total + num(v), 0)
export const orDash = (n) => (n ? String(n) : '-')

export function average(values) {
  const filled = values.filter((v) => !isNaN(parseFloat(v)))
  return filled.length ? String(Math.round((sum(filled) / filled.length) * 100) / 100) : '-'
}

// Small helpers for numbers and lists, used by the templates.
export const num = (v) => parseFloat(v) || 0
export const sum = (list) => list.reduce((total, v) => total + num(v), 0)
export const orDash = (n) => (n ? String(n) : '-')

export function average(values) {
  const filled = values.filter((v) => !isNaN(parseFloat(v)))
  return filled.length ? String(Math.round((sum(filled) / filled.length) * 100) / 100) : '-'
}

// Ask before removing an item from a list.
export const remove = (list, i, name) => window.confirm(`Remove ${name}?`) && list.splice(i, 1)

// The non-empty lines of a text box.
export const lines = (text) => text.split('\n').filter((line) => line.trim())

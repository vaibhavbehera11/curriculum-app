// Ask before removing an item from a list.
export const remove = (list, i, name) => window.confirm(`Remove ${name}?`) && list.splice(i, 1)

// The non-empty lines of a text box.
export const lines = (text) => text.split('\n').filter((line) => line.trim())

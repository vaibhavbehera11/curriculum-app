import { useLayoutEffect, useRef } from 'react'

// Text that can be clicked and typed into, right where it appears in the document.
export function T({ value, onChange, label, block }) {
  const ref = useRef(null)
  const Tag = block ? 'div' : 'span'

  // Copy the saved value into the box, but never while the teacher is typing in it.
  useLayoutEffect(() => {
    if (document.activeElement !== ref.current && ref.current.textContent !== value) {
      ref.current.textContent = value
    }
  })

  return (
    <Tag
      ref={ref}
      className="edit"
      contentEditable="plaintext-only"
      suppressContentEditableWarning
      role="textbox"
      aria-label={label}
      data-placeholder={label}
      onInput={(e) => onChange(e.currentTarget.innerText.replace(/\n$/, ''))}
    />
  )
}

// Add / remove buttons. They are never printed.
export function Btn({ onClick, children, title }) {
  return <button type="button" className="doc-btn no-print" title={title} onClick={onClick}>{children}</button>
}

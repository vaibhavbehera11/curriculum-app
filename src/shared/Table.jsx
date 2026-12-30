import { sum } from './helpers.js'

// Every table has the same width. `widths` are the column sizes on screen;
// `print` are the column sizes (mm) of the college's Word document, used for the PDF.
export function Table({ widths, print = widths, className = '', children }) {
  const share = (list, i) => `${(list[i] / sum(list)) * 100}%`
  return (
    <table className={className}>
      <colgroup>
        {widths.map((_, i) => <col key={i} style={{ '--screen': share(widths, i), '--print': share(print, i) }} />)}
      </colgroup>
      {/* Chrome repeats thead and tfoot on each page, which closes the top and bottom edges */}
      <thead className="edge"><tr><td colSpan={widths.length} /></tr></thead>
      <tbody>{children}</tbody>
      <tfoot className="edge"><tr><td colSpan={widths.length} /></tr></tfoot>
    </table>
  )
}

// Section titles I, J, L and N are separate boxes, as in the Word document.
export function Heading({ letter, text, print }) {
  return (
    <Table widths={[34, 427]} print={print} className="heading">
      <tr><th className="c">{letter})</th><th>{text}</th></tr>
    </Table>
  )
}

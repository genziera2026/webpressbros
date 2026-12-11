import { useState } from 'react'

export default function Faq({ items }) {
  const [open, setOpen] = useState(0)
  return (
    <div className="faq" data-stagger>
      {items.map(([q, a], i) => (
        <div className={`faq-item ${open === i ? 'open' : ''}`} key={q}>
          <h3>
            <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} aria-controls={`faq-${i}`} id={`faq-b-${i}`}>
              <span>{q}</span><i aria-hidden="true" />
            </button>
          </h3>
          <div className="faq-body" id={`faq-${i}`} role="region" aria-labelledby={`faq-b-${i}`}><div><p>{a}</p></div></div>
        </div>
      ))}
    </div>
  )
}

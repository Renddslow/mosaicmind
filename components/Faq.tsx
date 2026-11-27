'use client'

import { useState } from 'react'

export type FaqItem = { question?: string; answer?: string[] }

function Chevron() {
  return (
    <svg className="faq__chevron" width="14" height="14" viewBox="0 0 24 24"
         aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5"
         strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 9l6 6 6-6" />
    </svg>
  )
}

export function Faq({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <div className="faq__list">
      {items.map((item, i) => {
        const isOpen = open === i
        return (
          <div className="faq__item" key={item.question ?? i} data-open={isOpen}>
            <button
              className="faq__question"
              type="button"
              aria-expanded={isOpen}
              aria-controls={`faq-answer-${i}`}
              onClick={() => setOpen(isOpen ? null : i)}
            >
              <span>{item.question}</span>
              <Chevron />
            </button>
            {isOpen && (
              <div className="faq__answer" id={`faq-answer-${i}`}>
                {(item.answer ?? []).map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

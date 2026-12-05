'use client'

import { useState, type ReactNode } from 'react'

export type FaqItem = { question: string; answer: ReactNode }

export function FaqAccordion({ questions }: { questions: FaqItem[] }) {
  const [expanded, setExpanded] = useState<number | null>(0)

  return (
    <div className="faq-list">
      {questions.map((item, index) => {
        const isExpanded = expanded === index
        const panelId = `faq-answer-${index + 1}`

        return (
          <section className={`faq-item${index % 2 === 1 ? ' faq-item--alternate' : ''}`} key={item.question}>
            <h3 className="faq-item__heading">
              <button
                className="faq-item__trigger"
                type="button"
                aria-expanded={isExpanded}
                aria-controls={panelId}
                onClick={() => setExpanded(isExpanded ? null : index)}
              >
                {item.question}
              </button>
            </h3>
            <div className="faq-item__answer" id={panelId} hidden={!isExpanded}>
              <p>{item.answer}</p>
            </div>
          </section>
        )
      })}
    </div>
  )
}

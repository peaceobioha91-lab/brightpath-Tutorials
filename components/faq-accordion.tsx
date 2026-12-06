'use client'

import { useId, useState, type ReactNode } from 'react'

export type FaqItem = { question: string; answer: ReactNode; searchTerms?: string }

export function FaqAccordion({ questions, searchable = false }: { questions: FaqItem[]; searchable?: boolean }) {
  const [expandedQuestion, setExpandedQuestion] = useState<string | null>(questions[0]?.question ?? null)
  const [query, setQuery] = useState('')
  const idPrefix = useId().replace(/:/g, '')
  const normalizedQuery = query.trim().toLowerCase()
  const visibleQuestions = normalizedQuery
    ? questions.filter((item) => `${item.question} ${item.searchTerms ?? ''}`.toLowerCase().includes(normalizedQuery))
    : questions

  return (
    <>
      {searchable && (
        <div className="faq-search">
          <label className="faq-search__label" htmlFor={`${idPrefix}-search`}>Search questions</label>
          <input
            className="faq-search__input"
            id={`${idPrefix}-search`}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.currentTarget.value)}
            placeholder="Try fees, subjects or timetable"
            aria-controls={`${idPrefix}-list`}
          />
          <p className="faq-search__count" aria-live="polite">
            {visibleQuestions.length === 1 ? '1 question' : `${visibleQuestions.length} questions`}
          </p>
        </div>
      )}
      <div className="faq-list" id={`${idPrefix}-list`}>
        {visibleQuestions.length === 0 ? (
          <p className="faq-search__empty">No matching questions. Try a different search.</p>
        ) : visibleQuestions.map((item) => {
          const originalIndex = questions.indexOf(item)
          const isExpanded = expandedQuestion === item.question
          const panelId = `${idPrefix}-answer-${originalIndex + 1}`

          return (
            <section className={`faq-item${originalIndex % 2 === 1 ? ' faq-item--alternate' : ''}`} key={item.question}>
              <h3 className="faq-item__heading">
                <button
                  className="faq-item__trigger"
                  type="button"
                  aria-expanded={isExpanded}
                  aria-controls={panelId}
                  onClick={() => setExpandedQuestion(isExpanded ? null : item.question)}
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
    </>
  )
}

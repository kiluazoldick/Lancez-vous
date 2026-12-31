import type { CSSProperties } from 'react'
import { STATEMENT } from '@/lib/course'

const WORDS = STATEMENT.split(' ')

export function Statement() {
  return (
    <section
      aria-labelledby="principe-titre"
      data-words
      data-pinned
      style={{ '--n': WORDS.length } as CSSProperties}
      className="relative h-[220vh] bg-cobalt text-paper md:h-[240vh]"
    >
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <div className="mx-auto w-full max-w-[1600px] px-5 py-20 md:px-8 lg:px-10">
          <div className="flex items-center justify-between gap-4">
            <span className="pill pill-paper">Notre principe</span>
            <span className="hidden text-[11px] uppercase tracking-[0.2em] text-paper/70 sm:block">
              Le cours en une phrase
            </span>
          </div>
          <h2
            id="principe-titre"
            className="mx-auto mt-10 max-w-[15ch] text-center font-display text-[clamp(2rem,5.6vw,5.2rem)] font-semibold leading-[1.03] tracking-[-0.04em] md:mt-14 md:max-w-[19ch]"
          >
            {WORDS.map((word, index) => (
              <span key={`${word}-${index}`} className="w" style={{ '--i': index } as CSSProperties}>
                {word}{' '}
              </span>
            ))}
          </h2>
        </div>
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 bg-paper/20">
          <div
            className="h-full origin-left bg-cobalt-bright"
            style={{ transform: 'scaleX(var(--p, 0))' }}
          />
        </div>
      </div>
    </section>
  )
}

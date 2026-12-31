'use client'

import { useState, type CSSProperties } from 'react'
import { Plus } from 'lucide-react'
import { FAQ as QUESTIONS } from '@/lib/course'

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="questions" className="bg-paper text-ink">
      <div className="mx-auto max-w-[1600px] px-5 py-20 md:px-8 md:py-28 lg:px-10">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4" data-reveal="up">
            <span className="pill">Questions</span>
            <h2 className="mt-6 font-display text-[clamp(2.4rem,4.6vw,4.2rem)] font-semibold leading-[0.96] tracking-[-0.04em]">
              Avant de
              <br />
              <span className="text-cobalt">vous lancer.</span>
            </h2>
            <p className="mt-6 max-w-[30ch] text-[15px] leading-relaxed text-ink/70">
              Une autre question ? Écrivez-nous, on répond en moins d’un jour ouvré.
            </p>
            <a
              href="mailto:bonjour@lancez-vous.fr"
              className="mt-4 inline-block rounded-full bg-ink/5 px-4 py-2 text-sm font-medium transition-colors hover:bg-cobalt hover:text-paper"
            >
              bonjour@lancez-vous.fr
            </a>
          </div>

          <div className="border-t border-ink/15 md:col-span-7 md:col-start-6">
            {QUESTIONS.map((item, index) => {
              const open = openIndex === index
              return (
                <div
                  key={item.q}
                  className="border-b border-ink/15"
                  data-reveal="up"
                  style={{ '--reveal-delay': `${index * 60}ms` } as CSSProperties}
                >
                  <h3>
                    <button
                      type="button"
                      id={`faq-btn-${index}`}
                      aria-expanded={open}
                      aria-controls={`faq-panel-${index}`}
                      onClick={() => setOpenIndex(open ? null : index)}
                      className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                    >
                      <span className="font-display text-[1.25rem] font-medium leading-snug tracking-[-0.02em] transition-colors duration-300 group-hover:text-cobalt md:text-[1.6rem]">
                        {item.q}
                      </span>
                      <span
                        className={`grid size-9 shrink-0 place-items-center rounded-full border transition-all duration-500 ${
                          open
                            ? 'rotate-45 border-cobalt bg-cobalt text-paper'
                            : 'border-ink/20 text-ink group-hover:border-cobalt group-hover:text-cobalt'
                        }`}
                      >
                        <Plus className="size-4" aria-hidden />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${index}`}
                    role="region"
                    aria-labelledby={`faq-btn-${index}`}
                    inert={!open}
                    className={`grid transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-[58ch] pb-7 pr-10 text-[15px] leading-relaxed text-ink/75">{item.a}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

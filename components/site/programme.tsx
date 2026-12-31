'use client'

import { useState, type CSSProperties } from 'react'
import { ArrowRight, Plus } from 'lucide-react'
import { MODULES } from '@/lib/course'

export function Programme() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="programme" className="bg-paper py-24 text-ink md:py-36">
      <div className="mx-auto max-w-[1600px] px-5 md:px-8 lg:px-10">
        <div data-reveal="up" className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="pill">Le programme</span>
            <h2 className="mt-6 font-display text-[clamp(2.6rem,6.2vw,5.8rem)] font-semibold leading-[0.94] tracking-[-0.045em]">
              Six modules.
              <br />
              <span className="text-cobalt">Un site en ligne.</span>
            </h2>
          </div>
          <div className="max-w-[36ch] md:pb-2">
            <p className="text-base leading-relaxed text-ink/70">
              Chaque module : une vidéo courte, un atelier à faire tout de suite, un livrable à garder. Rien à
              installer, rien à réviser.
            </p>
            <a
              href="#tarif"
              className="group mt-5 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-cobalt"
            >
              Voir le tarif
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </a>
          </div>
        </div>

        <div className="mt-14 grid gap-x-6 gap-y-14 md:mt-20 md:grid-cols-2 md:gap-x-8 md:gap-y-20">
          {MODULES.map((module, index) => {
            const open = openIndex === index
            return (
              <article
                key={module.num}
                data-reveal="up"
                style={{ '--reveal-delay': `${(index % 2) * 120}ms` } as CSSProperties}
                className={index % 2 === 1 ? 'md:mt-24' : undefined}
              >
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`module-${module.num}`}
                  onClick={() => setOpenIndex(open ? -1 : index)}
                  className="group block w-full text-left"
                >
                  <span className="block aspect-[4/3] overflow-hidden rounded-[2rem] bg-ink/5">
                    <img
                      src={module.image}
                      alt={module.alt}
                      width={1152}
                      height={864}
                      loading={index < 2 ? 'eager' : 'lazy'}
                      className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                    />
                  </span>
                  <span className="mt-5 flex items-start justify-between gap-6">
                    <span className="block">
                      <span className="block text-[11px] font-medium uppercase tracking-[0.2em] text-ink/50">
                        {module.num} — {module.category} · {module.length}
                      </span>
                      <span className="mt-2 block font-display text-[clamp(1.5rem,2.7vw,2.5rem)] font-semibold leading-[1.02] tracking-[-0.035em] transition-colors duration-300 group-hover:text-cobalt">
                        {module.title}
                      </span>
                    </span>
                    <span
                      className={`mt-1 grid size-11 shrink-0 place-items-center rounded-full border transition-all duration-500 md:size-12 ${
                        open
                          ? 'rotate-45 border-cobalt bg-cobalt text-paper'
                          : 'border-ink/20 text-ink group-hover:border-cobalt group-hover:text-cobalt'
                      }`}
                    >
                      <Plus className="size-5" aria-hidden />
                    </span>
                  </span>
                </button>

                <div
                  id={`module-${module.num}`}
                  inert={!open}
                  className={`grid transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="pt-5">
                      <p className="max-w-[52ch] text-[15px] leading-relaxed text-ink/75 md:text-base">{module.lead}</p>
                      <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-ink/50">
                        À faire — <span className="font-semibold text-cobalt">{module.deliverable}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

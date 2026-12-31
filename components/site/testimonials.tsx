import type { CSSProperties } from 'react'

export function Testimonials() {
  return (
    <>
      <section id="temoignages" className="relative isolate flex min-h-[88svh] overflow-hidden bg-ink text-paper">
        <div className="absolute inset-0 -z-10">
          <div data-parallax="56" className="absolute inset-0">
            <img
              src="/images/atelier.png"
              alt=""
              aria-hidden="true"
              width={1344}
              height={756}
              loading="lazy"
              className="parallax-layer absolute inset-x-0 -top-[9%] h-[118%] w-full object-cover"
            />
          </div>
          <div aria-hidden="true" className="absolute inset-0 bg-ink/50" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/10" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-ink/70 via-transparent to-transparent" />
        </div>

        <div className="mx-auto flex w-full max-w-[1600px] flex-col justify-end px-5 py-14 md:px-8 md:py-20 lg:px-10">
          <div className="flex items-center justify-between gap-4" data-reveal="up">
            <span className="pill pill-paper">Elles et ils l’ont fait</span>
            <span className="hidden text-[11px] uppercase tracking-[0.2em] text-paper/70 sm:block">
              1 240 personnes formées en 2026
            </span>
          </div>

          <figure className="mt-10 md:mt-14" data-reveal="up" style={{ '--reveal-delay': '120ms' } as CSSProperties}>
            <blockquote className="max-w-[22ch] font-display text-[clamp(2rem,5.6vw,5.4rem)] font-semibold leading-[0.98] tracking-[-0.04em]">
              « J’ai publié mon premier site un mardi soir, à 23 h. Le mercredi matin,{' '}
              <span className="text-cobalt-bright">deux personnes</span> me demandaient un devis. »
            </blockquote>
            <figcaption className="mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-t border-paper/25 pt-5 text-[11px] uppercase tracking-[0.2em] md:mt-10">
              <span className="font-semibold">Margaux D.</span>
              <span className="text-paper/70">Fleuriste, Bordeaux</span>
              <span className="text-cobalt-bright">Six semaines après le début</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="bg-paper text-ink" aria-label="Autres témoignages">
        <div className="mx-auto max-w-[1600px] px-5 py-20 md:px-8 md:py-28 lg:px-10">
          <div className="grid gap-12 md:grid-cols-12 md:gap-8">
            <figure className="md:col-span-7" data-reveal="up">
              <blockquote className="font-display text-[clamp(1.7rem,3.2vw,3rem)] font-medium leading-[1.08] tracking-[-0.03em]">
                « Des modules courts, des exercices tout de suite. C’est comme ça que j’apprends. »
              </blockquote>
              <figcaption className="mt-5 text-[11px] uppercase tracking-[0.2em] text-ink/55">
                <span className="font-semibold text-ink">Lise M.</span> — Professeure de SVT, Nantes
              </figcaption>
            </figure>

            <div className="md:col-span-4 md:col-start-9">
              <figure data-reveal="up" style={{ '--reveal-delay': '140ms' } as CSSProperties}>
                <span aria-hidden="true" className="block h-px w-10 bg-cobalt" />
                <blockquote className="mt-5 font-display text-[clamp(1.3rem,1.9vw,1.7rem)] font-medium leading-[1.25] tracking-[-0.02em]">
                  « Je ne savais pas ce qu’était une balise. Aujourd’hui, le code n’est plus un mur, c’est un outil. »
                </blockquote>
                <figcaption className="mt-4 text-[11px] uppercase tracking-[0.2em] text-ink/55">
                  <span className="font-semibold text-ink">Ibrahim K.</span> — Graphiste indépendant, Lille
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

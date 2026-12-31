import type { CSSProperties } from 'react'
import { ArrowDown } from 'lucide-react'

const ROTATING_WORDS = ['faisant', 'publiant', 'partageant']

export function Hero() {
  return (
    <header id="top" className="relative isolate flex min-h-[100svh] overflow-hidden bg-ink text-paper">
      <div className="absolute inset-0 -z-10">
        <div data-parallax="64" className="absolute inset-0">
          <img
            src="/images/hero.png"
            alt="Trois personnes travaillent sur leurs ordinateurs autour d’une grande table en bois, dans un atelier lumineux baigné de lumière naturelle."
            width={1344}
            height={756}
            fetchPriority="high"
            className="parallax-layer absolute inset-x-0 -top-[9%] h-[118%] w-full object-cover"
          />
        </div>
        <div aria-hidden="true" className="absolute inset-0 bg-ink/25" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/45 to-ink/5" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-ink via-ink/65 to-transparent" />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-ink/75 to-transparent" />
      </div>

      <div className="mx-auto flex min-h-[100svh] w-full max-w-[1600px] flex-col justify-end px-5 pb-8 pt-32 md:px-8 md:pb-10 lg:px-10">
        <h1
          aria-label="Apprenez en faisant."
          className="font-display text-[clamp(3.4rem,11.4vw,10.6rem)] font-semibold leading-[0.86] tracking-[-0.05em]"
        >
          <span className="hero-line" aria-hidden="true">
            <span>Apprenez</span>
          </span>
          <span className="hero-line" aria-hidden="true">
            <span style={{ animationDelay: '140ms' }}>
              en{' '}
              <span className="inline-grid overflow-hidden align-bottom">
                {ROTATING_WORDS.map((word, index) => (
                  <span
                    key={word}
                    className="word-cycle col-start-1 row-start-1 text-cobalt-bright"
                    style={{ animationDelay: `${index * 3.2}s` } as CSSProperties}
                  >
                    {word}
                  </span>
                ))}
              </span>
            </span>
          </span>
        </h1>

        <div className="hero-fade mt-8 border-t border-paper/25 pt-6 md:mt-12" style={{ animationDelay: '520ms' }}>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <p className="max-w-[46ch] text-base leading-relaxed text-paper/90 md:text-lg">
              Lancez-vous est un cours en ligne pour créer son premier site web : six modules, six ateliers, et un
              projet bien à vous — en ligne avant la fin du mois.
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full bg-paper/10 px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-paper/85 ring-1 ring-paper/20 backdrop-blur-sm">
                Prochaine session — 6 janv. 2027
              </span>
              <a
                href="#programme"
                className="group inline-flex items-center gap-2 rounded-full bg-paper px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink transition-colors hover:bg-cobalt hover:text-paper"
              >
                Voir le programme
                <ArrowDown className="hero-bob size-4" aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

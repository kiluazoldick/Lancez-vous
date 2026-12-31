import type { CSSProperties } from 'react'
import { ArrowRight } from 'lucide-react'

export function FinalCta() {
  return (
    <section id="inscription" className="relative isolate flex min-h-[88svh] overflow-hidden bg-cobalt text-paper">
      <div className="absolute inset-0 -z-10">
        <div data-parallax="56" className="absolute inset-0">
          <img
            src="/images/fenetre.png"
            alt=""
            aria-hidden="true"
            width={1344}
            height={756}
            loading="lazy"
            className="parallax-layer absolute inset-x-0 -top-[9%] h-[118%] w-full object-cover"
          />
        </div>
        <div aria-hidden="true" className="absolute inset-0 bg-cobalt/70 mix-blend-multiply" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/35 to-ink/10" />
      </div>

      <div className="mx-auto flex w-full max-w-[1600px] flex-col justify-between px-5 pb-10 pt-24 md:px-8 md:pt-32 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="pill pill-paper">Dernière chose</span>
          <span className="text-[11px] uppercase tracking-[0.2em] text-paper/80">
            Prochaine session — 6 janvier 2027
          </span>
        </div>

        <h2
          data-reveal="clip"
          className="my-10 font-display text-[clamp(3rem,12.5vw,11.5rem)] font-semibold leading-[0.84] tracking-[-0.055em]"
        >
          Lancez-<span className="text-cobalt-bright">vous.</span>
        </h2>

        <div
          data-reveal="up"
          style={{ '--reveal-delay': '120ms' } as CSSProperties}
          className="flex flex-col gap-7 border-t border-paper/30 pt-7 md:flex-row md:items-center md:justify-between"
        >
          <p className="max-w-[46ch] text-base leading-relaxed text-paper/90">
            Le premier module est offert. Regardez-le ce soir, décidez demain — vous n’avez rien à perdre, sauf
            l’envie d’attendre.
          </p>
          <a
            href="mailto:bonjour@lancez-vous.fr?subject=Inscription%20au%20cours%20Lancez-vous"
            className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-paper px-7 py-4 text-sm font-semibold text-ink transition-colors hover:bg-cobalt-bright"
          >
            S’inscrire — 49 €
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  )
}

import type { CSSProperties } from 'react'
import { ArrowRight } from 'lucide-react'
import { INCLUDED } from '@/lib/course'

export function Pricing() {
  return (
    <section id="tarif" className="relative isolate overflow-hidden bg-ink text-paper">
      <div className="absolute inset-0 -z-10">
        <div data-parallax="56" className="absolute inset-0">
          <img
            src="/images/tarif.png"
            alt=""
            aria-hidden="true"
            width={1344}
            height={756}
            loading="lazy"
            className="parallax-layer absolute inset-x-0 -top-[9%] h-[118%] w-full object-cover"
          />
        </div>
        <div aria-hidden="true" className="absolute inset-0 bg-ink/65" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-ink via-ink/65 to-ink/20" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/40" />
      </div>

      <div className="mx-auto max-w-[1600px] px-5 py-24 md:px-8 md:py-32 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-paper/20 pb-4" data-reveal="up">
          <span className="pill">Le tarif</span>
          <span className="text-[11px] uppercase tracking-[0.2em] text-paper/65">
            Paiement unique · Accès à vie
          </span>
        </div>

        <div className="mt-10 grid gap-14 md:mt-14 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7">
            <p
              data-reveal="up"
              className="text-[11px] font-medium uppercase tracking-[0.2em] text-paper/70"
            >
              Un prix, pas de paliers
            </p>
            <p
              data-reveal="up"
              style={{ '--reveal-delay': '100ms' } as CSSProperties}
              className="mt-3 flex items-start font-display text-[clamp(6.5rem,19vw,15rem)] font-semibold leading-[0.8] tracking-[-0.06em] tabular-nums"
            >
              <span data-count="49" className="inline-block min-w-[1.08em] text-left">
                49
              </span>
              <span className="ml-2 mt-[0.14em] text-[0.34em] tracking-normal">€</span>
              <span className="ml-4 mt-[0.16em] text-[11px] font-medium uppercase leading-relaxed tracking-[0.2em] text-paper/70 md:ml-6">
                TTC
                <br />
                une fois
              </span>
            </p>

            <p
              data-reveal="up"
              style={{ '--reveal-delay': '180ms' } as CSSProperties}
              className="mt-8 max-w-[44ch] text-base leading-relaxed text-paper/85 md:text-lg"
            >
              Moins cher qu’un mois de logiciel. Vous gardez le cours, les mises à jour et les gabarits, sans
              abonnement et sans compte à résilier.
            </p>

            <div
              data-reveal="up"
              style={{ '--reveal-delay': '240ms' } as CSSProperties}
              className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4"
            >
              <a
                href="#inscription"
                className="group inline-flex items-center gap-2 rounded-full bg-cobalt px-6 py-4 text-sm font-semibold text-paper transition-colors hover:bg-cobalt-bright hover:text-ink"
              >
                Réserver ma place
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </a>
              <span className="text-[11px] uppercase tracking-[0.2em] text-paper/70">
                Garantie 14 jours, sans question
              </span>
            </div>
          </div>

          <div className="md:col-span-4 md:col-start-9 lg:pt-10" data-reveal="up">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-paper/70">Compris dans le cours</p>
            <ul className="mt-4 border-t border-paper/20">
              {INCLUDED.map((item, index) => (
                <li
                  key={item}
                  className="flex items-baseline gap-4 border-b border-paper/20 py-3.5 text-[15px] leading-snug"
                >
                  <span className="font-display text-xs font-semibold tabular-nums text-cobalt-bright">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

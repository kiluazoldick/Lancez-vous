'use client'

import { useEffect, useState } from 'react'
import { ArrowRight, Menu, X } from 'lucide-react'

const LINKS = [
  { href: '#programme', label: 'Programme' },
  { href: '#temoignages', label: 'Témoignages' },
  { href: '#tarif', label: 'Tarif' },
  { href: '#questions', label: 'Questions' },
]

export function SiteNav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.documentElement.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`mx-auto flex max-w-[1600px] items-center justify-between gap-3 px-5 transition-[padding] duration-500 md:px-8 lg:px-10 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        <a
          href="#top"
          onClick={() => setOpen(false)}
          className="rounded-full bg-paper px-5 py-2.5 font-display text-xl font-semibold leading-none tracking-[-0.035em] text-ink md:text-[1.45rem]"
        >
          Lancez-vous<span className="text-cobalt">.</span>
        </a>

        <nav
          aria-label="Principal"
          className={`hidden items-center gap-0.5 rounded-full p-1.5 transition-colors duration-500 lg:flex ${
            scrolled ? 'bg-ink' : 'bg-ink/45 ring-1 ring-paper/15 backdrop-blur-md'
          }`}
        >
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-paper/85 transition-colors hover:bg-paper/15 hover:text-paper"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <span
            className={`hidden rounded-full px-4 py-2.5 font-display text-sm font-semibold text-paper transition-colors duration-500 sm:inline-block ${
              scrolled ? 'bg-ink' : 'bg-ink/45 ring-1 ring-paper/15 backdrop-blur-md'
            }`}
          >
            49 €
          </span>
          <a
            href="#inscription"
            className="hidden items-center gap-2 rounded-full bg-cobalt px-5 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-cobalt-bright hover:text-ink sm:inline-flex"
          >
            S’inscrire <ArrowRight className="size-4" aria-hidden />
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="grid size-11 place-items-center rounded-full bg-paper text-ink lg:hidden"
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </div>

      <div
        id="menu-mobile"
        hidden={!open}
        className="fixed inset-0 -z-10 flex flex-col justify-between bg-ink px-5 pb-8 pt-28 text-paper md:px-8 lg:hidden"
      >
        <nav aria-label="Menu mobile" className="flex flex-col">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="border-b border-paper/15 py-5 font-display text-4xl font-semibold tracking-[-0.03em] transition-colors hover:text-cobalt-bright"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div>
          <a
            href="#inscription"
            onClick={() => setOpen(false)}
            className="flex w-full items-center justify-between rounded-full bg-cobalt px-6 py-4 text-base font-semibold text-paper"
          >
            S’inscrire — 49 € <ArrowRight className="size-5" aria-hidden />
          </a>
          <a href="mailto:bonjour@lancez-vous.fr" className="mt-4 block text-center text-sm text-paper/60">
            bonjour@lancez-vous.fr
          </a>
        </div>
      </div>
    </header>
  )
}

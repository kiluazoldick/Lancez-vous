'use client'

import { useEffect } from 'react'

/**
 * Pilote les animations liées au défilement :
 * - [data-reveal] : apparition des blocs à l'entrée dans l'écran
 * - [data-parallax="60"] : parallaxe verticale de l'image de fond (valeur = amplitude en px)
 * - [data-words] + [data-pinned] : révélation mot à mot d'un bloc épinglé (--p de 0 à 1)
 * - [data-count="49"] : compteur animé
 */
export function ScrollEffects() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const revealEls = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))

    if (prefersReduced) {
      revealEls.forEach((el) => el.classList.add('is-visible'))
      return
    }

    const counters = Array.from(document.querySelectorAll<HTMLElement>('[data-count]'))
    const counterObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const el = entry.target as HTMLElement
          counterObserver.unobserve(el)
          const target = Number(el.dataset.count ?? 0)
          const start = performance.now()
          const duration = 1300
          const tick = (now: number) => {
            const t = Math.min(1, (now - start) / duration)
            const eased = 1 - Math.pow(1 - t, 4)
            el.textContent = String(Math.round(target * eased))
            if (t < 1) requestAnimationFrame(tick)
          }
          requestAnimationFrame(tick)
        }
      },
      { threshold: 0.5 },
    )
    counters.forEach((el) => counterObserver.observe(el))

    const parallaxEls = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'))
    const wordEls = Array.from(document.querySelectorAll<HTMLElement>('[data-words]'))
    let frame = 0

    const update = () => {
      frame = 0
      const vh = window.innerHeight

      // Révélation : comparaison directe plutôt qu'IntersectionObserver, car un
      // élément masqué par clip-path (data-reveal="clip") est vu comme non intersecté.
      for (const el of revealEls) {
        if (el.classList.contains('is-visible')) continue
        if (el.getBoundingClientRect().top < vh * 0.88) el.classList.add('is-visible')
      }

      for (const el of parallaxEls) {
        const rect = el.getBoundingClientRect()
        if (rect.bottom < -200 || rect.top > vh + 200) continue
        const strength = Number(el.dataset.parallax || 40)
        const progress = (rect.top + rect.height / 2 - vh / 2) / (vh / 2 + rect.height / 2)
        el.style.setProperty('--py', `${(progress * strength).toFixed(1)}px`)
      }

      for (const el of wordEls) {
        const rect = el.getBoundingClientRect()
        let progress: number
        if (el.hasAttribute('data-pinned')) {
          const travel = rect.height - vh
          progress = travel > 0 ? (vh * 0.2 - rect.top) / (travel + vh * 0.2) : 1
        } else {
          progress = (vh * 0.85 - rect.top) / (rect.height + vh * 0.35)
        }
        el.style.setProperty('--p', Math.min(1, Math.max(0, progress)).toFixed(3))
      }
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      counterObserver.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return null
}

import { KEYWORDS } from '@/lib/course'

export function Marquee() {
  return (
    <section aria-label="Les mots-clés du cours" className="marquee overflow-hidden border-y border-paper/10 bg-ink py-5 text-paper md:py-7">
      <div className="lv-marquee flex w-max items-center">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
            {KEYWORDS.map((word) => (
              <li key={word} className="flex shrink-0 items-center">
                <span className="px-4 font-display text-[1.6rem] font-medium tracking-[-0.02em] md:px-6 md:text-[2.4rem]">
                  {word}
                </span>
                <span aria-hidden="true" className="size-1.5 rounded-full bg-cobalt-bright" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-[1600px] px-5 py-14 md:px-8 md:py-16 lg:px-10">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <p className="font-display text-3xl font-semibold tracking-[-0.03em]">
              Lancez-vous<span className="text-cobalt-bright">.</span>
            </p>
            <p className="mt-4 max-w-[38ch] text-sm leading-relaxed text-paper/65">
              Un cours en ligne pour créer son premier projet web. Écrit, filmé et monté à Lyon par Léa Vasseur et
              Thomas Ruiz.
            </p>
          </div>

          <nav aria-label="Sommaire" className="md:col-span-3 md:col-start-7">
            <p className="text-[11px] uppercase tracking-[0.2em] text-paper/45">Le cours</p>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm">
              <li>
                <a className="text-paper/85 transition-colors hover:text-cobalt-bright" href="#programme">
                  Programme
                </a>
              </li>
              <li>
                <a className="text-paper/85 transition-colors hover:text-cobalt-bright" href="#temoignages">
                  Témoignages
                </a>
              </li>
              <li>
                <a className="text-paper/85 transition-colors hover:text-cobalt-bright" href="#tarif">
                  Tarif
                </a>
              </li>
              <li>
                <a className="text-paper/85 transition-colors hover:text-cobalt-bright" href="#questions">
                  Questions
                </a>
              </li>
            </ul>
          </nav>

          <div className="md:col-span-3 md:col-start-10">
            <p className="text-[11px] uppercase tracking-[0.2em] text-paper/45">Écrire</p>
            <a
              href="mailto:bonjour@lancez-vous.fr"
              className="mt-4 inline-block text-sm text-paper/85 transition-colors hover:text-cobalt-bright"
            >
              bonjour@lancez-vous.fr
            </a>
            <p className="mt-3 text-sm leading-relaxed text-paper/60">
              Réponse en moins d’un jour ouvré, du lundi au vendredi.
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-paper/15 pt-5 text-[11px] uppercase tracking-[0.2em] text-paper/50">
          <span>© 2026 Lancez-vous</span>
          <span className="hidden sm:block">Site fait à la main — comme dans le module 03</span>
          <span>Mentions légales · CGV</span>
        </div>
      </div>
    </footer>
  )
}

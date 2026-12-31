import { ScrollEffects } from "@/components/site/scroll-effects";
import { SiteNav } from "@/components/site/site-nav";
import { Hero } from "@/components/site/hero";
import { Marquee } from "@/components/site/marquee";
import { Statement } from "@/components/site/statement";
import { Programme } from "@/components/site/programme";
import { Testimonials } from "@/components/site/testimonials";
import { Pricing } from "@/components/site/pricing";
import { Faq } from "@/components/site/faq";
import { FinalCta } from "@/components/site/final-cta";
import { SiteFooter } from "@/components/site/site-footer";

export default function Page() {
  return (
    <>
      <ScrollEffects />
      <SiteNav />
      <main className="bg-paper text-ink">
        <Hero />
        <Marquee />
        <Statement />
        <Programme />
        <Testimonials />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}

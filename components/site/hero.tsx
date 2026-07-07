import { Button } from "@/components/ui/button";
import { HeroIn } from "@/components/site/reveal";

const navLinks = [
  { href: "#salon", label: "Le salon" },
  { href: "#tarifs", label: "Tarifs" },
  { href: "#contact", label: "Horaires" },
  { href: "#contact", label: "Contact" },
];

export function Hero() {
  return (
    <section id="accueil" className="bg-brand text-white pb-23">
      <header className="flex items-center justify-between gap-4 px-6 py-5 sm:px-14">
        <a href="#accueil" className="font-script text-3xl text-white">
          SK Beauté
        </a>
        <nav className="hidden items-center gap-7.5 text-[13.5px] uppercase tracking-[.12em] md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-white/88 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <Button
          render={<a href="#contact" />}
          className="h-auto rounded-full bg-white px-5.5 py-2.75 text-[13px] font-semibold uppercase tracking-[.08em] text-brand transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_6px_18px_rgba(0,0,0,.25)]"
        >
          Prendre RDV
        </Button>
      </header>

      <div className="px-6 pt-18 text-center sm:px-14">
        <HeroIn>
          <h1 className="font-script text-[clamp(64px,13vw,130px)] leading-none [text-shadow:0_2px_24px_rgba(0,0,0,.18)]">
            SK Beauté
          </h1>
        </HeroIn>
        <HeroIn delay={0.15}>
          <p className="mt-6.5 text-[15px] uppercase tracking-[.4em] opacity-85">
            Fil · Cire · Manucure · Pieds
          </p>
        </HeroIn>
        <HeroIn delay={0.3} className="mt-9.5">
          <Button
            render={<a href="#tarifs" />}
            variant="outline"
            className="h-auto rounded-full border-white/50 bg-transparent px-8 py-3.25 text-sm uppercase tracking-[.14em] text-white transition-colors duration-250 hover:border-white hover:bg-white/12 hover:text-white"
          >
            Découvrir nos tarifs
          </Button>
        </HeroIn>
      </div>
    </section>
  );
}

import { Reveal } from "@/components/site/reveal";

export function Salon() {
  return (
    <section
      id="salon"
      className="grid scroll-mt-5 grid-cols-1 items-center gap-14 px-[clamp(32px,7vw,96px)] py-22 md:grid-cols-2"
    >
      <Reveal>
        <div className="mb-4 text-[13px] font-semibold uppercase tracking-[.28em] text-brand">
          Le salon
        </div>
        <h2 className="mb-4.5 text-[32px] font-semibold leading-tight tracking-tight sm:text-[40px]">
          La tradition du fil,
          <br />
          le soin du détail.
        </h2>
        <p className="mb-3.5 text-[16.5px] font-light leading-[1.8] text-stone-600">
          SK Beauté est un institut spécialisé dans l&apos;épilation au fil et à
          la cire chaude traditionnelle, ainsi que dans la beauté des mains et
          des pieds.
        </p>
        <p className="text-[16.5px] font-light leading-[1.8] text-stone-600">
          Des soins précis, un accueil simple et chaleureux, à des prix
          transparents.
        </p>
      </Reveal>
      <Reveal>
        {/* Emplacement photo — remplacer par <Image src="/salon.jpg" …> quand la photo du salon est disponible */}
        <div className="mx-auto flex h-95 w-full max-w-[520px] items-center justify-center bg-gradient-to-br from-cream to-line">
          <span className="px-6 text-center text-sm uppercase tracking-[.2em] text-brand/60">
            Photo du salon ou d&apos;un soin
          </span>
        </div>
      </Reveal>
    </section>
  );
}

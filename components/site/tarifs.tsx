import { cats } from "@/lib/data";
import { Reveal } from "@/components/site/reveal";

export function Tarifs() {
  return (
    <section id="tarifs" className="scroll-mt-5 pb-22">
      <Reveal className="bg-brand px-6 py-10.5 text-center text-white sm:px-14">
        <div className="mb-2.5 text-[13px] uppercase tracking-[.34em] opacity-80">
          Nos prestations
        </div>
        <div className="font-script text-5xl leading-none sm:text-[56px]">
          Tarifs
        </div>
      </Reveal>
      <div className="grid grid-cols-1 border-b border-line md:grid-cols-2">
        {cats.map((cat) => (
          <Reveal
            key={cat.title}
            className="border-b border-line px-8 py-11 sm:px-16 md:odd:border-r"
          >
            <h3 className="mb-4.5 text-xl font-semibold uppercase tracking-[.02em] text-brand">
              {cat.title}
            </h3>
            <div className="flex flex-col gap-2.5">
              {cat.items.map((it, i) => (
                <div
                  key={`${it.n}-${i}`}
                  className="flex items-baseline justify-between gap-4"
                >
                  <div>
                    <span className="text-[15px] text-ink">{it.n}</span>
                    {it.d && (
                      <div className="text-[13px] font-light text-stone-400">
                        {it.d}
                      </div>
                    )}
                  </div>
                  <span className="whitespace-nowrap text-[15px] font-semibold tabular-nums text-brand">
                    {it.p}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

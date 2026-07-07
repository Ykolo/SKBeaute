import { highlights } from "@/lib/data";
import { Reveal } from "@/components/site/reveal";

export function Highlights() {
  return (
    <Reveal className="grid grid-cols-2 gap-px border-b border-line bg-line lg:grid-cols-4">
      {highlights.map((h) => (
        <div
          key={h.t}
          className="bg-white px-7 py-8.5 text-center transition-colors duration-250 hover:bg-cream"
        >
          <div className="text-[17px] font-semibold text-brand">{h.t}</div>
          <div className="mt-1.5 text-sm font-light text-stone-500">{h.s}</div>
        </div>
      ))}
    </Reveal>
  );
}

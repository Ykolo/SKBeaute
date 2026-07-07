import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/reveal";

export function Contact() {
  return (
    <Reveal
      id="contact"
      className="grid scroll-mt-5 grid-cols-1 gap-12 bg-cream px-8 py-19 sm:grid-cols-2 sm:px-16 lg:grid-cols-3 lg:px-24"
    >
      <div>
        <div className="mb-4 text-[13px] font-semibold uppercase tracking-[.24em] text-brand">
          Horaires
        </div>
        <div className="flex flex-col gap-2.5 text-[15.5px] text-stone-600">
          <div className="flex justify-between gap-4">
            <span>Lundi – Samedi</span>
            <span className="font-medium text-ink">à confirmer</span>
          </div>
          <div className="flex justify-between gap-4">
            <span>Dimanche</span>
            <span className="font-medium text-ink">Fermé</span>
          </div>
        </div>
      </div>
      <div>
        <div className="mb-4 text-[13px] font-semibold uppercase tracking-[.24em] text-brand">
          Contact
        </div>
        <div className="flex flex-col gap-2.5 text-[15.5px] text-stone-600">
          <div>
            Téléphone · <span className="text-brand">à compléter</span>
          </div>
          <div>
            Adresse · <span className="text-brand">à compléter</span>
          </div>
        </div>
      </div>
      <div>
        <div className="mb-4 text-[13px] font-semibold uppercase tracking-[.24em] text-brand">
          Rendez-vous
        </div>
        <Button
          render={<a href="#accueil" />}
          className="h-auto rounded-full bg-brand px-6.5 py-3.25 text-sm font-medium uppercase tracking-[.08em] text-white transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-brand hover:shadow-[0_8px_20px_rgba(163,32,32,.35)]"
        >
          Appeler le salon
        </Button>
      </div>
    </Reveal>
  );
}

import { Hero } from "@/components/site/hero";
import { Highlights } from "@/components/site/highlights";
import { Salon } from "@/components/site/salon";
import { Tarifs } from "@/components/site/tarifs";
import { Contact } from "@/components/site/contact";
import { Footer } from "@/components/site/footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <Highlights />
      <Salon />
      <Tarifs />
      <Contact />
      <Footer />
    </main>
  );
}

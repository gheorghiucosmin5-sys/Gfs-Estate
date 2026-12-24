import type { Metadata } from "next";
import HeroSearch from "@/components/sections/HeroSearch";
import ServicesGrid from "@/components/sections/ServicesGrid";
import PropertyGrid from "@/components/property/PropertyGrid";
import WhyGFS from "@/components/sections/WhyGFS";
import NeighborhoodsGrid from "@/components/sections/NeighborhoodsGrid";
import CTAStrip from "@/components/sections/CTAStrip";
import Container from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "GFS Estate — Agenție Imobiliară București",
  description:
    "Cumpărare, vânzare, închiriere și administrare de proprietăți în București. Consultanță gratuită.",
  alternates: {
    canonical: "https://gfsestate.ro",
  },
  openGraph: {
    title: "GFS Estate — Agenție Imobiliară București",
    description:
      "Partenerul dumneavoastră imobiliar în București. Consultanță gratuită, fără angajamente.",
    url: "https://gfsestate.ro",
    type: "website",
  },
};

export default function HomePage() {
  return (
    <>
      {/* 5.1 Hero */}
      <HeroSearch />

      {/* 5.3 Servicii */}
      <section className="py-20 bg-white" aria-label="Serviciile noastre">
        <Container>
          <ServicesGrid />
        </Container>
      </section>

      {/* 5.4 Proprietăți recomandate */}
      <section className="py-20 bg-gray-50" aria-label="Proprietăți recomandate">
        <Container>
          <div className="text-center mb-10">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-brand-dark-900 mb-4">
              Proprietăți selectate pentru dumneavoastră
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Spuneți-ne ce căutați și vă trimitem ofertele disponibile.
            </p>
          </div>
          <PropertyGrid />
        </Container>
      </section>

      {/* 5.5 De ce GFS Estate */}
      <section className="py-20 bg-white" aria-label="De ce GFS Estate">
        <Container>
          <WhyGFS />
        </Container>
      </section>

      {/* 5.6 Cartiere București */}
      <section className="py-20 bg-gray-50" aria-label="Cartierele Bucureștiului">
        <Container>
          <NeighborhoodsGrid />
        </Container>
      </section>

      {/* 5.9 CTA Strip Final */}
      <CTAStrip />
    </>
  );
}

import type { Metadata } from "next";
import { Award, Heart, Lightbulb, Shield } from "lucide-react";
import Container from "@/components/ui/Container";
import Card from "@/components/ui/Card";
import CTAStrip from "@/components/sections/CTAStrip";

export const metadata: Metadata = {
  title: "Despre GFS Estate — Agenție Imobiliară București",
  description:
    "Aflați cine este GFS Estate: servicii de cumpărare, vânzare, închiriere și administrare în București.",
  openGraph: {
    title: "Despre GFS Estate | Agenție Imobiliară București",
    description:
      "Cunoașteți serviciile și valorile GFS Estate.",
  },
};

const valori = [
  {
    Icon: Shield,
    titlu: "Transparență totală",
    desc: "Niciun comision ascuns, nicio informație reținută. Vă prezentăm toate detaliile proprietății și ale tranzacției — inclusiv cele nefavorabile.",
  },
  {
    Icon: Award,
    titlu: "Profesionalism",
    desc: "Cunoașterea legislației și a pieței este responsabilitatea noastră.",
  },
  {
    Icon: Lightbulb,
    titlu: "Expertiză locală profundă",
    desc: "Cunoaștem fiecare cartier din București: prețuri reale, tendințe actuale, avantaje și dezavantaje. Vă oferim informații pe care nu le găsiți pe platforme.",
  },
  {
    Icon: Heart,
    titlu: "Orientare spre client",
    desc: "Satisfacția dumneavoastră nu se termină la semnarea contractului. Rămânem disponibili și după tranzacție pentru orice întrebare sau nevoie ulterioară.",
  },
];

export default function DespreNoiPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-dark-900 via-brand-dark-800 to-brand-purple-800 pt-24 pb-16">
        <Container>
          <div className="max-w-3xl">
            <p className="text-brand-gold-500 text-sm font-semibold uppercase tracking-widest mb-3">
              Povestea noastră
            </p>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-5 leading-tight">
              Partenerul dumneavoastră imobiliar în București
            </h1>
            <p className="text-brand-purple-200 text-lg leading-relaxed">
              GFS Estate a luat naștere dintr-o convingere simplă: piața imobiliară din România
              are nevoie de mai multă transparență, mai multă expertiză și mai mult respect
              față de client. Suntem aici să demonstrăm că se poate.
            </p>
          </div>
        </Container>
      </section>

      {/* Valori */}
      <section className="py-16 bg-gray-50">
        <Container>
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold text-brand-dark-900 mb-3">
              Valorile care ne ghidează
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Nu sunt vorbe goale — sunt principii pe care le aplicăm în fiecare interacțiune
              cu clienții și partenerii noștri.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {valori.map(({ Icon, titlu, desc }) => (
              <Card key={titlu} padding="md" hover>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-brand-purple-100 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-5 h-5 text-brand-purple-800" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-brand-dark-900 mb-2">{titlu}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <CTAStrip />
    </>
  );
}

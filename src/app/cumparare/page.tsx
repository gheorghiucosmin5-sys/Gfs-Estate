import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileText, CheckCircle } from "lucide-react";
import Container from "@/components/ui/Container";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import PropertyCard from "@/components/property/PropertyCard";
import CTAStrip from "@/components/sections/CTAStrip";
import MortgageCalculator from "@/components/sections/MortgageCalculator";
import { mockProperties } from "@/data/properties";

export const metadata: Metadata = {
  title: "Cumpără o proprietate în București",
  description:
    "Găsim locuința sau investiția potrivită pentru bugetul și preferințele dumneavoastră. Apartamente și case de vânzare în București — GFS Estate.",
  openGraph: {
    title: "Cumpără o proprietate în București | GFS Estate",
    description:
      "Agenți licențiați, negociere profesională și suport juridic complet. Cumpărare imobiliară în București.",
  },
};

const saleProperties = mockProperties.filter((p) => p.transaction === "sale").slice(0, 3);

const buyingSteps = [
  {
    nr: "1",
    titlu: "Stabilim bugetul",
    desc: "Discutăm despre resursele disponibile, avans și opțiunile de credit ipotecar.",
  },
  {
    nr: "2",
    titlu: "Identificăm proprietăți",
    desc: "Căutăm activ în portofoliu și pe piață proprietăți care se potrivesc criteriilor tale.",
  },
  {
    nr: "3",
    titlu: "Vizionăm împreună",
    desc: "Organizăm vizionările și oferim opinii obiective bazate pe cunoașterea pieței.",
  },
  {
    nr: "4",
    titlu: "Negociem prețul",
    desc: "Negociem în numele tău pentru prețul și condițiile cele mai avantajoase.",
  },
  {
    nr: "5",
    titlu: "Semnăm la notar",
    desc: "Te asistăm la notar, la bancă și la predarea oficială a proprietății.",
  },
];

const avantaje = [
  "Agenți licențiați ANAISC",
  "Bază de date exclusivă cu proprietăți",
  "Negociere profesională în interesul tău",
  "Verificare juridică documente",
  "Asistență la notar inclusă",
  "Fără comision ascuns sau surprize",
];

export default function CumpararePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-dark-900 via-brand-dark-800 to-brand-purple-800 pt-24 pb-16">
        <Container>
          <div className="max-w-3xl">
            <p className="text-brand-gold-500 text-sm font-semibold uppercase tracking-widest mb-3">
              Serviciu GFS Estate
            </p>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-5 leading-tight">
              Cumpără proprietatea perfectă cu un expert alături
            </h1>
            <p className="text-brand-purple-200 text-lg leading-relaxed mb-8">
              Găsim locuința sau investiția potrivită pentru bugetul și preferințele dumneavoastră.
              De la prima căutare până la semnarea la notar — suntem alături.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/proprietati?tip=sale">
                <Button
                  size="lg"
                  className="bg-brand-gold-500 hover:bg-brand-gold-600 text-brand-dark-900 focus-visible:ring-brand-gold-500"
                  aria-label="Caută proprietăți de vânzare în București"
                >
                  Caută proprietăți de vânzare
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  variant="ghost"
                  size="lg"
                  className="text-white hover:bg-white/10 border border-white/30"
                >
                  Consultanță gratuită
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Proces cumpărare */}
      <section className="py-16 bg-white">
        <Container>
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold text-brand-dark-900 mb-3">
              Cum funcționează procesul de cumpărare
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              De la prima discuție până la cheile în mână — 5 pași simpli cu GFS Estate alături.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6">
            {buyingSteps.map(({ nr, titlu, desc }) => (
              <div key={nr} className="text-center">
                <div
                  className="w-12 h-12 rounded-full bg-brand-purple-800 text-white font-bold text-lg flex items-center justify-center mx-auto mb-3"
                  aria-hidden="true"
                >
                  {nr}
                </div>
                <h3 className="font-semibold text-brand-dark-900 mb-2">{titlu}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Proprietăți de vânzare */}
      <section className="py-16 bg-gray-50">
        <Container>
          <div className="flex items-end justify-between mb-8 flex-wrap gap-4">
            <div>
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-brand-dark-900 mb-1">
                Proprietăți de vânzare selectate
              </h2>
              <p className="text-gray-500">Oferte curente — actualizate zilnic</p>
            </div>
            <Link
              href="/proprietati?tip=sale"
              className="flex items-center gap-1 text-brand-purple-800 font-semibold hover:underline text-sm"
            >
              Vezi toate <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {saleProperties.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        </Container>
      </section>

      {/* Calculator ipotecă */}
      <section className="py-16 bg-white">
        <Container>
          <div className="text-center mb-10">
            <h2 className="font-serif text-3xl font-bold text-brand-dark-900 mb-3">
              Calculator Ipotecă
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Estimați rata lunară pentru proprietatea dorită. Ajustați valorile pentru
              diferite scenarii de finanțare.
            </p>
          </div>
          <MortgageCalculator />
          <p className="text-center text-sm text-gray-400 mt-8">
            Vrem să obțineți cel mai bun credit.{" "}
            <Link href="/contact" className="text-brand-purple-700 hover:underline">
              Contactați-ne
            </Link>{" "}
            pentru oferte personalizate de la băncile partenere GFS Estate.
          </p>
        </Container>
      </section>

      {/* De ce GFS Estate + Ghid */}
      <section className="py-16 bg-brand-purple-50">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="font-serif text-2xl font-bold text-brand-dark-900 mb-6">
                De ce să cumpărați prin GFS Estate
              </h2>
              <ul className="space-y-3" role="list">
                {avantaje.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-gray-700">
                    <CheckCircle
                      className="w-5 h-5 text-emerald-500 shrink-0"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <Card padding="lg">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-purple-100 flex items-center justify-center shrink-0">
                  <FileText className="w-6 h-6 text-brand-purple-800" aria-hidden="true" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-brand-dark-900 text-lg mb-2">
                    Ghidul Complet al Cumpărătorului
                  </h3>
                  <p className="text-gray-500 text-sm mb-5">
                    Tot ce trebuie să știți despre cumpărarea unui imobil în România — acte,
                    taxe, juridic și negociere. 24 de pagini, complet gratuit.
                  </p>
                  <a
                    href="/ghid-cumparator.pdf"
                    download
                    aria-label="Descarcă Ghidul Cumpărătorului în format PDF"
                  >
                    <Button variant="secondary">Descarcă gratuit (PDF)</Button>
                  </a>
                </div>
              </div>
            </Card>
          </div>
        </Container>
      </section>

      <CTAStrip />
    </>
  );
}

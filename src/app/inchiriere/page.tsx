import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle, Clock, FileText, Shield, Wrench } from "lucide-react";
import Container from "@/components/ui/Container";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import PropertyCard from "@/components/property/PropertyCard";
import CTAStrip from "@/components/sections/CTAStrip";
import { mockProperties } from "@/data/properties";

export const metadata: Metadata = {
  title: "Închirieri apartamente și case în București",
  description:
    "Apartamente și case disponibile imediat în București — cu tot suportul juridic inclus. Chiriași și proprietari, GFS Estate vă ajută.",
  openGraph: {
    title: "Închirieri în București | GFS Estate",
    description:
      "Găsim chiriașul potrivit sau proprietatea potrivită. Suport juridic complet, contract standard, urmărim plata chiriei.",
  },
};

const rentProperties = mockProperties.filter((p) => p.transaction === "rent").slice(0, 3);

const procesChirias = [
  { nr: "1", titlu: "Caută și filtrează", desc: "Filtrează după cartier, preț și număr de camere." },
  { nr: "2", titlu: "Programează vizionarea", desc: "Organizăm vizionarea la o oră convenabilă, inclusiv în weekend." },
  { nr: "3", titlu: "Verificăm actele", desc: "Verificăm că proprietatea este liberă de sarcini și că proprietarul deține actele necesare." },
  { nr: "4", titlu: "Semnăm contractul", desc: "Contract standard, clar și echitabil. Explicăm fiecare clauză înainte de semnare." },
];

const beneficiiProprietar = [
  {
    Icon: Shield,
    titlu: "Chiriaș verificat",
    desc: "Selectăm și verificăm chiriașii prin referințe anterioare și dovada veniturilor.",
  },
  {
    Icon: FileText,
    titlu: "Contract legal complet",
    desc: "Contract de închiriere conform legislației, cu clauze de protecție pentru proprietar.",
  },
  {
    Icon: Clock,
    titlu: "Urmărim plata chiriei",
    desc: "Monitorizăm plata chiriei și intervenim prompt la orice întârziere.",
  },
  {
    Icon: Wrench,
    titlu: "Gestionăm situațiile neprevăzute",
    desc: "Suntem punctul de contact pentru chiriaș, nu dumneavoastră.",
  },
];

const faqItems = [
  {
    q: "Ce documente trebuie să aduc pentru a închiria?",
    a: "Buletin de identitate, dovadă venituri (fluturaș salariu sau extras cont, ultimele 3 luni) și uneori referințe de la chiria anterioară. Proprietarul poate solicita și un garant.",
  },
  {
    q: "Câte luni de garanție se solicită de obicei?",
    a: "De regulă 1-2 luni de chirie ca garanție, rambursabilă la finalul contractului dacă proprietatea este returnată în starea inițială.",
  },
  {
    q: "Cât durează procesul de la vizionare la mutare?",
    a: "De obicei 5-10 zile lucrătoare — timp pentru verificarea documentelor, semnarea contractului și predarea cheilor.",
  },
  {
    q: "Pot închiria proprietatea mea prin GFS Estate?",
    a: "Da. Evaluăm gratuit, fotografiem profesional și găsim chiriaș verificat în cel mai scurt timp. Contactați-ne pentru detalii.",
  },
];

export default function InchirierePage() {
  return (
    <>
      {/* Hero cu dual CTA */}
      <section className="bg-gradient-to-br from-brand-dark-900 via-brand-dark-800 to-brand-purple-800 pt-24 pb-16">
        <Container>
          <p className="text-brand-gold-500 text-sm font-semibold uppercase tracking-widest mb-3">
            Serviciu GFS Estate
          </p>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-5 leading-tight max-w-3xl">
            Închiriere imobiliară în București — chiriaș sau proprietar
          </h1>
          <p className="text-brand-purple-200 text-lg leading-relaxed mb-10 max-w-2xl">
            Fie că ești în căutarea locuinței perfecte, fie că vrei să-ți închiriezi proprietatea
            rapid și sigur — GFS Estate te ajută cu tot suportul juridic inclus.
          </p>

          <p className="mb-6 text-white">
            Cauți chirie?{" "}
            <Link href="/profil-chirias" className="text-brand-gold-500 font-semibold underline">Completează fișa de chiriaș</Link>
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl">
            <Link href="/proprietati?tip=rent">
              <Button
                size="lg"
                fullWidth
                className="bg-brand-gold-500 hover:bg-brand-gold-600 text-brand-dark-900 focus-visible:ring-brand-gold-500"
                aria-label="Caută proprietăți de închiriat în București"
              >
                Caut o proprietate
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </Button>
            </Link>
            <Link href="#listare-proprietate">
              <Button
                variant="ghost"
                size="lg"
                fullWidth
                className="text-white hover:bg-white/10 border border-white/30"
              >
                Vreau să închiriez
              </Button>
            </Link>
          </div>
        </Container>
      </section>

      {/* Proprietăți de închiriat */}
      <section className="py-16 bg-gray-50">
        <Container>
          <div className="flex items-end justify-between mb-8 flex-wrap gap-4">
            <div>
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-brand-dark-900 mb-1">
                Apartamente și case disponibile
              </h2>
              <p className="text-gray-500">Contactați-ne pentru ofertele disponibile</p>
            </div>
            <Link
              href="/proprietati?tip=rent"
              className="flex items-center gap-1 text-brand-purple-800 font-semibold hover:underline text-sm"
            >
              Toate ofertele <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rentProperties.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
          {rentProperties.length === 0 && (
            <p className="text-center text-gray-400 py-10">
              Nu sunt proprietăți disponibile momentan. Contactați-ne pentru oferte noi.
            </p>
          )}
        </Container>
      </section>

      {/* Procesul pentru chiriaș */}
      <section className="py-16 bg-white">
        <Container>
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold text-brand-dark-900 mb-3">
              Cum funcționează procesul de închiriere
            </h2>
            <p className="text-gray-500 max-w-lg mx-auto">
              Simplu și rapid — de la primă vizionare la cheile în mână.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {procesChirias.map(({ nr, titlu, desc }) => (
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

      {/* Beneficii proprietar */}
      <section className="py-16 bg-brand-purple-50" id="listare-proprietate">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-brand-purple-600 font-semibold uppercase tracking-wider text-sm mb-3">
                Ești proprietar?
              </p>
              <h2 className="font-serif text-3xl font-bold text-brand-dark-900 mb-5 leading-tight">
                Găsim chiriaș verificat pentru proprietatea ta
              </h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                Fotografiem profesional, listăm pe toate platformele și verificăm fiecare chiriaș
                înainte de semnarea contractului. Proprietatea ta este în mâini bune.
              </p>
              <Link href="/contact">
                <Button size="lg" aria-label="Contactați GFS Estate pentru a lista proprietatea">
                  Contactați-ne pentru listare
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {beneficiiProprietar.map(({ Icon, titlu, desc }) => (
                <Card key={titlu} padding="md">
                  <div className="w-9 h-9 rounded-lg bg-brand-purple-100 flex items-center justify-center mb-3">
                    <Icon className="w-4.5 h-4.5 text-brand-purple-800" aria-hidden="true" />
                  </div>
                  <h3 className="font-semibold text-brand-dark-900 mb-1 text-sm">{titlu}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
                </Card>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-white">
        <Container>
          <div className="max-w-2xl mx-auto">
            <h2 className="font-serif text-3xl font-bold text-brand-dark-900 mb-3 text-center">
              Întrebări frecvente
            </h2>
            <p className="text-gray-500 text-center mb-10">
              Răspunsuri la cele mai comune întrebări despre procesul de închiriere.
            </p>
            <div className="space-y-3">
              {faqItems.map(({ q, a }) => (
                <details
                  key={q}
                  className="group border border-gray-200 rounded-xl overflow-hidden"
                >
                  <summary className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer font-medium text-brand-dark-900 hover:bg-brand-purple-50 transition-colors list-none">
                    {q}
                    <span
                      className="text-brand-purple-600 text-xl shrink-0 transition-transform group-open:rotate-45"
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </summary>
                  <div className="px-5 pb-4 text-sm text-gray-600 leading-relaxed border-t border-gray-100">
                    <p className="pt-3">{a}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <CTAStrip />
    </>
  );
}

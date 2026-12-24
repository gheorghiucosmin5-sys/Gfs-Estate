import type { Metadata } from "next";
import {
  CheckCircle, FileText, CreditCard, Wrench, Phone, BarChart3, Shield,
} from "lucide-react";
import Container from "@/components/ui/Container";
import Card from "@/components/ui/Card";
import CTAStrip from "@/components/sections/CTAStrip";
import AdminOfferForm from "@/components/forms/AdminOfferForm";

export const metadata: Metadata = {
  title: "Administrare proprietăți în București",
  description:
    "Gestionăm proprietatea dumneavoastră de la A la Z — colectare chirie, reparații, rapoarte lunare. Ideal pentru diaspora și investitori.",
  openGraph: {
    title: "Administrare proprietăți București | GFS Estate",
    description:
      "Locuiți în afara țării? Administrăm proprietatea dvs. — colectare chirie, reparații, rapoarte lunare. Liniște totală.",
  },
};

const ceInclude = [
  {
    Icon: CreditCard,
    titlu: "Colectare chirie & virament",
    desc: "Colectăm chiria lunar și o viram direct în contul dumneavoastră, oriunde vă aflați.",
  },
  {
    Icon: FileText,
    titlu: "Raport lunar detaliat",
    desc: "Primiți lunar un raport PDF cu toate veniturile, cheltuielile și starea proprietății.",
  },
  {
    Icon: Wrench,
    titlu: "Gestionare reparații",
    desc: "Coordonăm reparațiile cu meșteri de încredere la prețuri negociate, fără stres pentru voi.",
  },
  {
    Icon: Phone,
    titlu: "Punct de contact unic",
    desc: "Suntem noi punctul de contact al chiriașului — nu voi. Rezolvăm orice situație.",
  },
  {
    Icon: Shield,
    titlu: "Verificare periodică a stării",
    desc: "Inspecții trimestriale ale proprietății cu raport foto, pentru liniștea dumneavoastră.",
  },
  {
    Icon: BarChart3,
    titlu: "Optimizare venituri",
    desc: "Analizăm piața local și ajustăm chiria la prețul corect la fiecare reînnoire de contract.",
  },
];

export default function AdministrarePage() {
  return (
    <>
      {/* Hero emoțional */}
      <section className="bg-gradient-to-br from-brand-dark-900 via-brand-dark-800 to-brand-purple-800 pt-24 pb-16">
        <Container>
          <div className="max-w-3xl">
            <p className="text-brand-gold-500 text-sm font-semibold uppercase tracking-widest mb-3">
              Serviciu GFS Estate
            </p>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-5 leading-tight">
              Proprietatea dumneavoastră, liniștea noastră de gestionat
            </h1>
            <p className="text-brand-purple-200 text-lg leading-relaxed mb-4">
              Locuiți în afara țării sau pur și simplu nu aveți timp să vă ocupați de proprietate?
              GFS Estate administrează totul — de la chirie la reparații — cu rapoarte lunare clare.
            </p>
            <p className="text-brand-gold-400 font-semibold">
              Fără surprize. Fără bătăi de cap. Banii la timp.
            </p>
          </div>
        </Container>
      </section>

      {/* Ce include */}
      <section className="py-16 bg-white">
        <Container>
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold text-brand-dark-900 mb-3">
              Ce include administrarea GFS Estate
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Un serviciu complet — de la colectarea chiriei până la gestionarea situațiilor
              neprevăzute.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ceInclude.map(({ Icon, titlu, desc }) => (
              <Card key={titlu} padding="md" hover>
                <div className="w-10 h-10 rounded-lg bg-brand-purple-100 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-brand-purple-800" aria-hidden="true" />
                </div>
                <h3 className="font-semibold text-brand-dark-900 mb-2">{titlu}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Formular ofertă */}
      <section className="py-16 bg-brand-purple-50" id="oferta-personalizata">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-brand-purple-600 font-semibold uppercase tracking-wider text-sm mb-3">
                Ofertă personalizată
              </p>
              <h2 className="font-serif text-3xl font-bold text-brand-dark-900 mb-5 leading-tight">
                Solicită oferta pentru proprietatea dumneavoastră
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Fiecare proprietate este unică. Completați formularul și un specialist GFS Estate
                vă contactează în 24 de ore cu o ofertă personalizată și un plan de acțiune.
              </p>
              <ul className="space-y-3" role="list">
                {[
                  "Ofertă gratuită, fără angajamente",
                  "Contract de administrare transparent",
                  "Rapoarte lunare în format digital",
                  "Disponibili 7 zile din 7 pentru urgențe",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-gray-700">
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
              <h3 className="font-semibold text-brand-dark-900 text-lg mb-1">
                Detalii proprietate
              </h3>
              <p className="text-gray-500 text-sm mb-6">
                Completați și vă contactăm în maxim 24 de ore.
              </p>
              <AdminOfferForm />
            </Card>
          </div>
        </Container>
      </section>

      <CTAStrip />
    </>
  );
}

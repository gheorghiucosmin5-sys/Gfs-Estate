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

const pachete = [
  {
    nume: "Basic",
    pret: "5%",
    subtitlu: "din chiria lunară",
    desc: "Ideal pentru proprietarii care vor să mențină controlul parțial.",
    inclus: [
      "Colectare chirie lunară",
      "Virament în cont",
      "Raport lunar simplificat",
      "Asistență contractuală",
    ],
    highlight: false,
  },
  {
    nume: "Standard",
    pret: "8%",
    subtitlu: "din chiria lunară",
    desc: "Cel mai ales pachet — administrare completă fără griji.",
    inclus: [
      "Tot ce include Basic",
      "Raport lunar detaliat (PDF)",
      "Gestionare reparații minore",
      "Inspecție trimestrială",
      "Reînnoire contracte",
    ],
    highlight: true,
  },
  {
    nume: "Premium",
    pret: "12%",
    subtitlu: "din chiria lunară",
    desc: "Administrare totală, inclusiv găsire chiriaș nou.",
    inclus: [
      "Tot ce include Standard",
      "Găsire chiriaș nou (inclusiv)",
      "Fotografii profesionale incluse",
      "Negociere chirie inclusă",
      "Urgențe 24/7",
    ],
    highlight: false,
  },
];

const testimonialDiaspora = {
  text: "Locuiesc în Germania de 8 ani și GFS Estate administrează două apartamente ale mele din București. Primesc chirie la timp, raport lunar și nu am nicio bătaie de cap. Este exact ce căutam.",
  autor: "Mihai P.",
  rol: "Proprietar 2 apartamente — Berlin, Germania",
};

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

      {/* Pachete prețuri */}
      <section className="py-16 bg-brand-purple-50">
        <Container>
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold text-brand-dark-900 mb-3">
              Alege pachetul potrivit
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Comision transparent, calculat la chiria efectiv încasată — fără costuri ascunse.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {pachete.map(({ nume, pret, subtitlu, desc, inclus, highlight }) => (
              <div
                key={nume}
                className={`rounded-2xl border-2 p-7 flex flex-col ${
                  highlight
                    ? "border-brand-purple-800 bg-white shadow-lg shadow-brand-purple-100 relative"
                    : "border-gray-200 bg-white"
                }`}
              >
                {highlight && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-brand-purple-800 text-white text-xs font-semibold uppercase tracking-wider px-4 py-1 rounded-full">
                    Recomandat
                  </span>
                )}
                <div className="mb-5">
                  <h3 className="font-serif text-xl font-bold text-brand-dark-900 mb-1">
                    {nume}
                  </h3>
                  <div className="flex items-baseline gap-1 mb-1">
                    <span className="text-4xl font-bold text-brand-purple-800">{pret}</span>
                  </div>
                  <p className="text-sm text-gray-400">{subtitlu}</p>
                  <p className="text-sm text-gray-500 mt-2">{desc}</p>
                </div>
                <ul className="space-y-2.5 flex-1 mb-6" role="list">
                  {inclus.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-gray-700">
                      <CheckCircle
                        className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
                <a href="#oferta-personalizata">
                  <button
                    className={`w-full py-3 rounded-lg font-semibold text-sm transition-colors ${
                      highlight
                        ? "bg-brand-purple-800 text-white hover:bg-brand-purple-700"
                        : "border-2 border-brand-purple-800 text-brand-purple-800 hover:bg-brand-purple-50"
                    }`}
                    aria-label={`Solicită ofertă pentru pachetul ${nume}`}
                  >
                    Solicită ofertă
                  </button>
                </a>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-gray-400 mt-6">
            * Comisioanele se aplică la chiria efectiv încasată. Serviciile de găsire chiriaș sunt
            incluse în pachetul Premium sau pot fi adăugate separat.
          </p>
        </Container>
      </section>

      {/* Testimonial diaspora */}
      <section className="py-16 bg-white">
        <Container>
          <div className="max-w-2xl mx-auto text-center">
            <figure>
              <blockquote className="font-serif text-xl text-brand-dark-900 leading-relaxed mb-6">
                &ldquo;{testimonialDiaspora.text}&rdquo;
              </blockquote>
              <figcaption>
                <p className="font-semibold text-brand-dark-900">{testimonialDiaspora.autor}</p>
                <p className="text-sm text-gray-400 mt-1">{testimonialDiaspora.rol}</p>
              </figcaption>
            </figure>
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

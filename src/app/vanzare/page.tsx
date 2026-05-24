import type { Metadata } from "next";
import { CheckCircle, Camera, BarChart3, Globe, Scale, TrendingUp } from "lucide-react";
import Container from "@/components/ui/Container";
import Card from "@/components/ui/Card";
import CTAStrip from "@/components/sections/CTAStrip";
import ValuationForm from "@/components/forms/ValuationForm";

export const metadata: Metadata = {
  title: "Vinde proprietatea ta în București",
  description:
    "Evaluare gratuită, fotografii profesionale și expunere maximă pe toate platformele. Vindem rapid și la prețul corect — GFS Estate.",
  openGraph: {
    title: "Vinde proprietatea ta în București | GFS Estate",
    description:
      "Evaluare gratuită fără angajamente. Listăm pe 10+ platforme și vindem rapid.",
  },
};

const procesVanzare = [
  {
    nr: "01",
    titlu: "Evaluare gratuită",
    desc: "Un agent vine la proprietate, analizează piața locală și vă prezintă prețul optim de listare.",
  },
  {
    nr: "02",
    titlu: "Fotografii profesionale",
    desc: "Sesiune foto HD și tur virtual 360°. Proprietatea arată impecabil pe toate platformele.",
  },
  {
    nr: "03",
    titlu: "Listare & promovare",
    desc: "Listăm simultan pe Imobiliare.ro, Storia.ro, OLX și promovăm pe Facebook & Instagram.",
  },
  {
    nr: "04",
    titlu: "Calificăm cumpărătorii",
    desc: "Filtrăm solicitările și organizăm vizionări doar cu persoane serios interesate.",
  },
  {
    nr: "05",
    titlu: "Negociere & contract",
    desc: "Negociem în interesul dumneavoastră și vă asistăm la notar până la finalizare.",
  },
];

const serviciiMarketing = [
  {
    Icon: Camera,
    titlu: "Fotografii HD + Tur Virtual 360°",
    desc: "Fiecare proprietate este prezentată profesional cu echipament dedicat.",
  },
  {
    Icon: Globe,
    titlu: "Prezență pe 10+ platforme",
    desc: "Imobiliare.ro, Storia.ro, OLX, Anuntul.ro, Facebook, Instagram și altele.",
  },
  {
    Icon: BarChart3,
    titlu: "Rapoarte săptămânale",
    desc: "Primiți statistici despre vizualizări, contacte și feedback de la potențiali cumpărători.",
  },
  {
    Icon: Scale,
    titlu: "Suport juridic complet",
    desc: "Verificăm documentele, asistăm la notar și gestionăm toată birocrația.",
  },
  {
    Icon: TrendingUp,
    titlu: "Strategie de preț optimizată",
    desc: "Analizăm piața locală și stabilim prețul care aduce oferte rapid.",
  },
  {
    Icon: CheckCircle,
    titlu: "Comision transparent",
    desc: "Transparență totală — comisionul se datorează exclusiv la vânzarea efectivă.",
  },
];

const ceIncludeEvaluarea = [
  "Evaluare comparativă de piață (CMA)",
  "Prețul optim de listare",
  "Timp estimat de vânzare",
  "Recomandări pentru creșterea valorii",
  "Raport PDF detaliat, gratuit",
];

export default function VanzarePage() {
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
              Vindem proprietatea dumneavoastră rapid și la prețul corect
            </h1>
            <p className="text-brand-purple-200 text-lg leading-relaxed">
              Evaluare gratuită, fotografii profesionale și expunere maximă pe toate platformele.
              Comision doar la vânzarea efectivă — zero riscuri pentru dumneavoastră.
            </p>
          </div>
        </Container>
      </section>

      {/* Procesul de vânzare — timeline */}
      <section className="py-16 bg-white">
        <Container>
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold text-brand-dark-900 mb-3">
              Cum vindem proprietatea dumneavoastră
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Un proces transparent, optimizat pentru vânzare rapidă la prețul maxim.
            </p>
          </div>

          <div className="relative">
            <div
              className="hidden md:block absolute top-6 left-[10%] right-[10%] h-0.5 bg-brand-purple-100"
              aria-hidden="true"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8">
              {procesVanzare.map(({ nr, titlu, desc }) => (
                <div key={nr} className="relative text-center">
                  <div className="w-12 h-12 rounded-full bg-brand-purple-800 text-white font-bold flex items-center justify-center mx-auto mb-4 relative z-10 text-sm">
                    {nr}
                  </div>
                  <h3 className="font-semibold text-brand-dark-900 mb-2">{titlu}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Formular evaluare gratuită — CRITICAL */}
      <section className="py-16 bg-brand-purple-50" id="evaluare-gratuita">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Stânga — beneficii */}
            <div>
              <p className="text-brand-purple-600 font-semibold uppercase tracking-wider text-sm mb-3">
                Complet gratuit, fără angajamente
              </p>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-brand-dark-900 mb-5 leading-tight">
                Cât valorează proprietatea dumneavoastră?
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Un agent GFS Estate vine la proprietatea dumneavoastră, analizează piața locală
                și vă prezintă un raport complet de evaluare — gratuit, fără nicio obligație.
              </p>
              <ul className="space-y-3" role="list">
                {ceIncludeEvaluarea.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-gray-700">
                    <CheckCircle
                      className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8 p-5 bg-white rounded-xl border border-brand-purple-100">
                <p className="text-sm text-gray-500 italic">
                  &ldquo;Am vândut apartamentul în 22 de zile, la prețul pe care mi l-am dorit.
                  Fotografiile profesionale și promovarea pe toate platformele au făcut
                  diferența.&rdquo;
                </p>
                <p className="mt-3 text-sm font-semibold text-brand-dark-900">Elena D.</p>
                <p className="text-xs text-gray-400">
                  Vânzătoare apartament 3 camere, Dorobanți
                </p>
              </div>
            </div>

            {/* Dreapta — formular */}
            <Card padding="lg">
              <h3 className="font-semibold text-brand-dark-900 text-lg mb-1">
                Solicită evaluarea gratuită
              </h3>
              <p className="text-gray-500 text-sm mb-6">
                Completați formularul — un agent vă contactează în maxim 2 ore.
              </p>
              <ValuationForm />
            </Card>
          </div>
        </Container>
      </section>

      {/* Servicii marketing */}
      <section className="py-16 bg-white">
        <Container>
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold text-brand-dark-900 mb-3">
              Ce includem în serviciul de vânzare
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Fiecare proprietate primește tratamentul premium GFS Estate — de la foto până la notar.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {serviciiMarketing.map(({ Icon, titlu, desc }) => (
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

      <CTAStrip />
    </>
  );
}

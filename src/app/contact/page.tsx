import type { Metadata } from "next";
import Image from "next/image";
import { Phone, Mail, MapPin, Clock, MessageCircle, Award } from "lucide-react";
import Container from "@/components/ui/Container";
import Card from "@/components/ui/Card";
import ContactForm from "@/components/forms/ContactForm";
import { team } from "@/data/team";

export const metadata: Metadata = {
  title: "Contact — GFS Estate",
  description:
    "Contactați GFS Estate pentru cumpărare, vânzare, închiriere sau administrare de proprietăți în București. Răspundem în maximum 2 ore.",
  openGraph: {
    title: "Contact | GFS Estate",
    description:
      "Suntem la dispoziția dumneavoastră telefonic, pe WhatsApp, email sau la sediul din București.",
  },
};

const infoCanale = [
  {
    Icon: Phone,
    titlu: "Telefon",
    valoare: "0770 742 476",
    href: "tel:0770742476",
    descriere: "Disponibil L–V: 09:00–18:00",
  },
  {
    Icon: MessageCircle,
    titlu: "WhatsApp",
    valoare: "0770 742 476",
    href: `https://wa.me/40770742476?text=${encodeURIComponent(
      "Bună ziua! Aș dori o consultanță din partea GFS Estate."
    )}`,
    descriere: "Răspuns în maxim 30 de minute",
    external: true,
  },
  {
    Icon: Mail,
    titlu: "Email",
    valoare: "gfsesatate2@gmail.com",
    href: "mailto:gfsesatate2@gmail.com",
    descriere: "Răspundem în maximum 2 ore",
  },
  {
    Icon: MapPin,
    titlu: "Sediu",
    valoare: "Str. Exemplu nr. 10, Sector 1",
    href: "https://maps.google.com",
    descriere: "București, România",
    external: true,
  },
];

const faqContact = [
  {
    q: "Cât de repede primesc un răspuns?",
    a: "În zilele lucrătoare răspundem în maxim 2 ore la orice mesaj sau apel. Pe WhatsApp răspunsul vine de obicei în 30 de minute.",
  },
  {
    q: "Oferiți consultanță telefonică gratuită?",
    a: "Da — sunați la 0770 742 476 și un agent vă răspunde imediat. Consultanța inițială este complet gratuită, fără angajamente.",
  },
  {
    q: "Lucrați și în afara Bucureștiului?",
    a: "Avem expertiză în principal în București și zona Ilfov (Pipera, Voluntari, Bragadiru). Pentru alte județe, contactați-ne pentru a verifica disponibilitatea.",
  },
  {
    q: "Cum pot programa o evaluare gratuită a proprietății?",
    a: "Completați formularul de pe pagina /vanzare sau sunați direct. Un agent vine la proprietate și vă oferă o evaluare comparativă de piață, gratuit.",
  },
];

const oreProgram = [
  { zi: "Luni – Vineri", ore: "09:00 – 18:00" },
  { zi: "Sâmbătă", ore: "10:00 – 14:00" },
  { zi: "Duminică", ore: "Închis" },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-dark-900 via-brand-dark-800 to-brand-purple-800 pt-24 pb-14">
        <Container>
          <div className="max-w-2xl">
            <p className="text-brand-gold-500 text-sm font-semibold uppercase tracking-widest mb-3">
              Suntem la dispoziția dumneavoastră
            </p>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
              Contactați GFS Estate
            </h1>
            <p className="text-brand-purple-200 text-lg leading-relaxed">
              Cumpărare, vânzare, închiriere sau administrare — un agent specialist vă
              răspunde în maximum 2 ore.
            </p>
          </div>
        </Container>
      </section>

      {/* Canale de contact */}
      <section className="py-10 bg-white border-b border-gray-100">
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {infoCanale.map(({ Icon, titlu, valoare, href, descriere, external }) => (
              <a
                key={titlu}
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="flex items-start gap-4 p-5 rounded-xl border border-gray-200 bg-white hover:border-brand-purple-300 hover:shadow-sm transition-all group"
                aria-label={`${titlu}: ${valoare}`}
              >
                <div className="w-10 h-10 rounded-lg bg-brand-purple-100 flex items-center justify-center shrink-0 group-hover:bg-brand-purple-200 transition-colors">
                  <Icon className="w-5 h-5 text-brand-purple-800" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-0.5">
                    {titlu}
                  </p>
                  <p className="font-semibold text-brand-dark-900 text-sm group-hover:text-brand-purple-800 transition-colors">
                    {valoare}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">{descriere}</p>
                </div>
              </a>
            ))}
          </div>
        </Container>
      </section>

      {/* Formular + Hartă */}
      <section className="py-16 bg-gray-50">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Formular */}
            <div className="lg:col-span-2">
              <h2 className="font-serif text-2xl font-bold text-brand-dark-900 mb-2">
                Trimiteți-ne un mesaj
              </h2>
              <p className="text-gray-500 mb-8">
                Completați formularul și un agent specialist vă contactează în maxim 2 ore.
              </p>
              <Card padding="lg">
                <ContactForm />
              </Card>
            </div>

            {/* Sidebar info */}
            <div className="space-y-6">
              {/* Program */}
              <Card padding="md">
                <h3 className="flex items-center gap-2 font-semibold text-brand-dark-900 mb-4">
                  <Clock className="w-4 h-4 text-brand-purple-600" aria-hidden="true" />
                  Program de lucru
                </h3>
                <dl className="space-y-2.5">
                  {oreProgram.map(({ zi, ore }) => (
                    <div key={zi} className="flex justify-between text-sm">
                      <dt className="text-gray-500">{zi}</dt>
                      <dd
                        className={`font-medium ${
                          ore === "Închis"
                            ? "text-red-400"
                            : "text-brand-dark-900"
                        }`}
                      >
                        {ore}
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <p className="text-xs text-gray-400">
                    Urgențe și WhatsApp disponibile și în afara programului.
                  </p>
                </div>
              </Card>

              {/* Hartă */}
              <div className="rounded-xl overflow-hidden border border-gray-200 bg-gradient-to-br from-brand-purple-50 to-brand-purple-100 h-56 flex flex-col items-center justify-center gap-2">
                <MapPin className="w-8 h-8 text-brand-purple-400" aria-hidden="true" />
                <p className="font-medium text-brand-dark-900 text-sm">
                  Str. Exemplu nr. 10, Sector 1
                </p>
                <p className="text-xs text-gray-400">București, România</p>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-brand-purple-700 hover:underline mt-1"
                  aria-label="Deschide locația în Google Maps"
                >
                  Deschide în Google Maps →
                </a>
              </div>

              {/* WhatsApp CTA */}
              <a
                href={`https://wa.me/40770742476?text=${encodeURIComponent(
                  "Bună ziua! Aș dori o consultanță din partea GFS Estate."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-xl transition-colors"
                aria-label="Contactați GFS Estate pe WhatsApp"
              >
                <MessageCircle className="w-6 h-6 shrink-0" fill="currentColor" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-sm">Scrie-ne pe WhatsApp</p>
                  <p className="text-xs text-green-100">Răspuns în ~30 de minute</p>
                </div>
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* Director agenți */}
      <section className="py-16 bg-white">
        <Container>
          <div className="text-center mb-10">
            <h2 className="font-serif text-3xl font-bold text-brand-dark-900 mb-3">
              Contactați direct un agent
            </h2>
            <p className="text-gray-500 max-w-lg mx-auto">
              Fiecare agent este specializat pe anumite cartiere — alegeți agentul potrivit
              pentru zona dumneavoastră de interes.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {team.map((agent) => (
              <Card key={agent.nume} padding="none" hover>
                <div className="relative h-48 overflow-hidden rounded-t-xl bg-gray-100">
                  <Image
                    src={agent.image}
                    alt={agent.nume}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-brand-dark-900 text-sm mb-0.5">
                    {agent.nume}
                  </h3>
                  <p className="text-brand-purple-700 text-xs font-medium mb-1">
                    {agent.titlu}
                  </p>
                  <p className="text-xs text-gray-400 mb-3 flex items-center gap-1">
                    <MapPin className="w-3 h-3 shrink-0" aria-hidden="true" />
                    {agent.specializare}
                  </p>
                  <p className="text-xs text-gray-400 mb-4 flex items-center gap-1">
                    <Award className="w-3 h-3 shrink-0 text-brand-gold-500" aria-hidden="true" />
                    {agent.licenta}
                  </p>
                  <div className="flex flex-col gap-2">
                    <a
                      href={`tel:${agent.telefon.replace(/\s/g, "")}`}
                      className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-brand-purple-800 transition-colors"
                      aria-label={`Sunați agentul ${agent.nume}`}
                    >
                      <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      {agent.telefon}
                    </a>
                    <a
                      href={`mailto:${agent.email}`}
                      className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-brand-purple-800 transition-colors"
                      aria-label={`Email agent ${agent.nume}`}
                    >
                      <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      {agent.email}
                    </a>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-gray-50">
        <Container>
          <div className="max-w-2xl mx-auto">
            <h2 className="font-serif text-3xl font-bold text-brand-dark-900 mb-3 text-center">
              Întrebări frecvente
            </h2>
            <p className="text-gray-500 text-center mb-10">
              Răspunsuri la cele mai comune întrebări despre colaborarea cu GFS Estate.
            </p>
            <div className="space-y-3">
              {faqContact.map(({ q, a }) => (
                <details
                  key={q}
                  className="group border border-gray-200 rounded-xl overflow-hidden bg-white"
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
    </>
  );
}

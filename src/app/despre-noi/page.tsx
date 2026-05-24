import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, Award, MapPin, Users, Heart, Lightbulb, Shield } from "lucide-react";
import Container from "@/components/ui/Container";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import StatsBar from "@/components/sections/StatsBar";
import CTAStrip from "@/components/sections/CTAStrip";

export const metadata: Metadata = {
  title: "Despre GFS Estate — Agenție Imobiliară București",
  description:
    "Aflați povestea GFS Estate: 12 ani pe piața imobiliară din București, echipă licențiată ANAISC și peste 500 de tranzacții reușite. Transparență și profesionalism.",
  openGraph: {
    title: "Despre GFS Estate | Agenție Imobiliară București",
    description:
      "12 ani de experiență, agenți licențiați ANAISC și mii de familii ajutate. Cunoașteți echipa GFS Estate.",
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
    titlu: "Profesionalism certificat",
    desc: "Toți agenții noștri dețin licențe ANAISC valabile și parcurg programe de formare continuă. Cunoașterea legislației și a pieței este responsabilitatea noastră.",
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

const echipa = [
  {
    nume: "Andreea Popescu",
    titlu: "Director & Agent Senior",
    specializare: "Floreasca, Dorobanți, Herăstrău",
    licenta: "ANAISC nr. 12345",
    telefon: "0712 000 001",
    email: "andreea@gfsestate.ro",
    image: "https://picsum.photos/seed/agent-andreea/400/400",
    experienta: "10 ani",
  },
  {
    nume: "Mihai Ionescu",
    titlu: "Agent Imobiliar Senior",
    specializare: "Pipera, Voluntari, Ilfov",
    licenta: "ANAISC nr. 12346",
    telefon: "0712 000 002",
    email: "mihai@gfsestate.ro",
    image: "https://picsum.photos/seed/agent-mihai/400/400",
    experienta: "7 ani",
  },
  {
    nume: "Elena Constantin",
    titlu: "Agent Imobiliar",
    specializare: "Cotroceni, Militari, Drumul Taberei",
    licenta: "ANAISC nr. 12347",
    telefon: "0712 000 003",
    email: "elena@gfsestate.ro",
    image: "https://picsum.photos/seed/agent-elena/400/400",
    experienta: "5 ani",
  },
  {
    nume: "Alexandru Marin",
    titlu: "Agent Imobiliar",
    specializare: "Titan, Vitan, Berceni, Sector 3",
    licenta: "ANAISC nr. 12348",
    telefon: "0712 000 004",
    email: "alex@gfsestate.ro",
    image: "https://picsum.photos/seed/agent-alex/400/400",
    experienta: "4 ani",
  },
];

const parteneri = {
  banci: ["BRD Groupe Société Générale", "BCR", "Raiffeisen Bank", "ING Bank", "UniCredit Bank"],
  notari: [
    "Birou Notarial Central București",
    "Cabinet Notar Public Ionescu & Asociații",
    "Birou Notarial Floreasca",
  ],
};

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
              Partenerul dumneavoastră imobiliar în București de peste 12 ani
            </h1>
            <p className="text-brand-purple-200 text-lg leading-relaxed">
              GFS Estate a luat naștere dintr-o convingere simplă: piața imobiliară din România
              are nevoie de mai multă transparență, mai multă expertiză și mai mult respect
              față de client. Suntem aici să demonstrăm că se poate.
            </p>
          </div>
        </Container>
      </section>

      {/* Povestea */}
      <section className="py-16 bg-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-80 lg:h-full min-h-[320px] rounded-2xl overflow-hidden">
              <Image
                src="https://picsum.photos/seed/gfs-office/800/600"
                alt="Biroul GFS Estate din București"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="font-serif text-3xl font-bold text-brand-dark-900 mb-5">
                De unde am pornit și unde suntem astăzi
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  GFS Estate a fost fondată în 2013 cu un singur agent și o misiune clară:
                  să ofere servicii imobiliare corecte, transparente și orientate cu adevărat
                  spre nevoile clientului.
                </p>
                <p>
                  Astăzi, echipa noastră numără patru agenți licențiați ANAISC cu specializare
                  pe cartierele principale ale Bucureștiului — de la Floreasca și Dorobanți în
                  nord, până la Cotroceni și Titan.
                </p>
                <p>
                  Peste 500 de tranzacții reușite, sute de familii care și-au găsit casa prin
                  noi și o reputație construită pas cu pas — acesta este GFS Estate în 2025.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Cifre animate */}
      <StatsBar />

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

      {/* Echipa */}
      <section className="py-16 bg-white">
        <Container>
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold text-brand-dark-900 mb-3">
              Echipa GFS Estate
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Agenți licențiați ANAISC, specializați pe cartierele Bucureștiului. Cunoaștem piața
              din interior.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {echipa.map((agent) => (
              <Card key={agent.nume} padding="none" hover>
                <div className="relative h-56 overflow-hidden rounded-t-xl bg-gray-100">
                  <Image
                    src={agent.image}
                    alt={agent.nume}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-brand-dark-900 text-base mb-0.5">
                    {agent.nume}
                  </h3>
                  <p className="text-brand-purple-700 text-sm font-medium mb-1">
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
                      aria-label={`Trimiteți email agentului ${agent.nume}`}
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

      {/* Licențe ANAISC */}
      <section className="py-14 bg-brand-purple-50">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="flex items-start gap-6 bg-white rounded-2xl p-8 border border-brand-purple-100 shadow-sm">
              <div className="w-14 h-14 rounded-xl bg-brand-gold-400/20 flex items-center justify-center shrink-0">
                <Award className="w-7 h-7 text-brand-gold-500" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-serif text-xl font-bold text-brand-dark-900 mb-2">
                  Autorizație ANAISC & Licențe de Broker
                </h2>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  GFS Estate este agenție imobiliară autorizată, înregistrată la Autoritatea Națională
                  pentru Autorizarea și Acreditarea în Intermediere Imobiliară și Servicii Conexe
                  (ANAISC). Toți agenții dețin licențe individuale valabile și respectă Codul
                  Deontologic al profesiei.
                </p>
                <div className="flex flex-wrap gap-3">
                  {echipa.map((a) => (
                    <span
                      key={a.licenta}
                      className="inline-flex items-center gap-1.5 text-xs font-medium bg-brand-purple-50 text-brand-purple-800 px-3 py-1.5 rounded-full border border-brand-purple-200"
                    >
                      <Award className="w-3 h-3" aria-hidden="true" />
                      {a.licenta} — {a.nume}
                    </span>
                  ))}
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-brand-gold-400/20 text-brand-dark-900 px-3 py-1.5 rounded-full border border-brand-gold-400">
                    <Award className="w-3 h-3 text-brand-gold-500" aria-hidden="true" />
                    Autorizație agenție ANAISC nr. A-2013-BUC-0042
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Parteneri */}
      <section className="py-16 bg-white">
        <Container>
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold text-brand-dark-900 mb-3">
              Parteneri de încredere
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Colaborăm cu bănci și birouri notariale de top pentru a asigura tranzacții rapide
              și sigure.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Bănci partenere */}
            <div>
              <h3 className="flex items-center gap-2 font-semibold text-brand-dark-900 mb-5 uppercase tracking-wider text-xs">
                <span className="w-6 h-px bg-brand-purple-300" aria-hidden="true" />
                Bănci partenere
                <span className="flex-1 h-px bg-brand-purple-100" aria-hidden="true" />
              </h3>
              <ul className="space-y-3" role="list">
                {parteneri.banci.map((banca) => (
                  <li
                    key={banca}
                    className="flex items-center gap-3 p-3 rounded-lg border border-gray-100 bg-gray-50"
                  >
                    <div
                      className="w-8 h-8 rounded-full bg-brand-purple-100 flex items-center justify-center shrink-0"
                      aria-hidden="true"
                    >
                      <Shield className="w-4 h-4 text-brand-purple-600" />
                    </div>
                    <span className="text-sm font-medium text-brand-dark-900">{banca}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Notari parteneri */}
            <div>
              <h3 className="flex items-center gap-2 font-semibold text-brand-dark-900 mb-5 uppercase tracking-wider text-xs">
                <span className="w-6 h-px bg-brand-purple-300" aria-hidden="true" />
                Birouri Notariale Partenere
                <span className="flex-1 h-px bg-brand-purple-100" aria-hidden="true" />
              </h3>
              <ul className="space-y-3" role="list">
                {parteneri.notari.map((notar) => (
                  <li
                    key={notar}
                    className="flex items-center gap-3 p-3 rounded-lg border border-gray-100 bg-gray-50"
                  >
                    <div
                      className="w-8 h-8 rounded-full bg-brand-gold-400/20 flex items-center justify-center shrink-0"
                      aria-hidden="true"
                    >
                      <Award className="w-4 h-4 text-brand-gold-500" />
                    </div>
                    <span className="text-sm font-medium text-brand-dark-900">{notar}</span>
                  </li>
                ))}
              </ul>

              {/* Box contact echipă */}
              <div className="mt-8 p-5 rounded-xl bg-brand-purple-800 text-white">
                <div className="flex items-center gap-2 mb-2">
                  <Users className="w-5 h-5 text-brand-gold-400" aria-hidden="true" />
                  <span className="font-semibold">Contactați echipa noastră</span>
                </div>
                <p className="text-brand-purple-200 text-sm mb-4">
                  Orice întrebare despre serviciile GFS Estate — suntem la un mesaj distanță.
                </p>
                <Link href="/contact">
                  <Button
                    className="bg-brand-gold-500 hover:bg-brand-gold-600 text-brand-dark-900 focus-visible:ring-brand-gold-500"
                    aria-label="Mergi la pagina de contact GFS Estate"
                  >
                    Contactează echipa →
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <CTAStrip />
    </>
  );
}

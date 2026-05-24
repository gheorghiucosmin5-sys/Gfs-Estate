import { Metadata } from "next";
import { Suspense } from "react";
import Container from "@/components/ui/Container";
import PropertiesListing from "@/components/property/PropertiesListing";

export const metadata: Metadata = {
  title: "Proprietăți disponibile în București",
  description:
    "Descoperă apartamente, case și garsoniere de vânzare sau închiriere în București — Floreasca, Dorobanți, Pipera, Cotroceni și alte cartiere. Oferte actualizate zilnic de GFS Estate.",
  openGraph: {
    title: "Proprietăți disponibile în București | GFS Estate",
    description:
      "Apartamente, case și garsoniere de vânzare sau închiriere în București. Filtrează după cartier, tip și preț.",
  },
};

export default function ProprietatiPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-dark-900 via-brand-dark-800 to-brand-purple-800 pt-24 pb-14">
        <Container>
          <p className="text-brand-gold-500 text-sm font-semibold uppercase tracking-widest mb-3">
            Portofoliu GFS Estate
          </p>
          <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
            Proprietăți disponibile în București
          </h1>
          <p className="text-brand-purple-200 text-lg max-w-2xl leading-relaxed">
            Descoperă cele mai bune oferte de apartamente, case și garsoniere —
            actualizate zilnic de echipa GFS Estate.
          </p>
        </Container>
      </section>

      {/* Filtre + Grid */}
      <Suspense
        fallback={
          <div className="py-20 text-center text-gray-400">
            Se încarcă proprietățile...
          </div>
        }
      >
        <PropertiesListing />
      </Suspense>
    </>
  );
}

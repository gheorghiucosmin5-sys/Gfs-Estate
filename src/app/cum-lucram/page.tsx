import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import Card from "@/components/ui/Card";
import CTAStrip from "@/components/sections/CTAStrip";

export const metadata: Metadata = {
  title: "Cum lucrăm și cât costă",
  description: "Pașii colaborării și comisioanele GFS Estate la închiriere și vânzare.",
  alternates: { canonical: "https://gfsestate.ro/cum-lucram" },
};

const pasi = [
  ["1. Discutăm", "Ne spuneți ce aveți sau ce căutați, la telefon ori pe WhatsApp."],
  ["2. Stabilim condițiile", "Comisionul este comunicat și trecut în contract înainte de a începe."],
  ["3. Vizionări", "Organizăm vizionările și filtrăm solicitările."],
  ["4. Semnare", "Vă asistăm la contract și, la vânzare, la notar."],
];

const comisioane = [
  ["Închiriere", "50%", "din chiria pe o lună"],
  ["Vânzare", "0% sau 2%", "din preț, în funcție de proprietate"],
];

export default function CumLucramPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-brand-dark-900 via-brand-dark-800 to-brand-purple-800 pt-24 pb-14">
        <Container>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-white">Cum lucrăm și cât costă</h1>
        </Container>
      </section>
      <section className="py-16 bg-white">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-14">
            {pasi.map(([titlu, text]) => (
              <Card key={titlu} padding="md">
                <h2 className="font-semibold text-brand-dark-900 mb-2">{titlu}</h2>
                <p className="text-sm text-gray-600">{text}</p>
              </Card>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {comisioane.map(([tip, valoare, detaliu]) => (
              <Card key={tip} padding="lg">
                <p className="text-sm uppercase tracking-wider text-gray-500">{tip}</p>
                <p className="text-4xl font-bold text-brand-purple-800 my-2">{valoare}</p>
                <p className="text-sm text-gray-600">{detaliu}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>
      <CTAStrip />
    </>
  );
}

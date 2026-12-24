import Container from "@/components/ui/Container";

export default function LegalPage({ titlu, sectiuni }: { titlu: string; sectiuni: [string, string][] }) {
  return (
    <section className="py-16">
      <Container>
        <div className="max-w-2xl mx-auto text-gray-700">
          <h1 className="font-serif text-3xl font-bold text-brand-dark-900 mb-4">{titlu}</h1>
          <p className="mb-8 text-sm">
            GFS ESTATE S.R.L., CUI 50356072, Reg. Com. J17/1040/2024, sediu: Galați, Str. Saturn nr. 2, bl. B1,
            sc. 1, parter, ap. 1. Contact: gfsestate2@gmail.com, 0770 742 476.
          </p>
          {sectiuni.map(([h, text]) => (
            <div key={h} className="mb-6">
              <h2 className="font-semibold text-brand-dark-900 mb-2">{h}</h2>
              <p className="leading-relaxed">{text}</p>
            </div>
          ))}
          <p className="text-sm text-gray-500">Actualizat: 24 decembrie 2026. ANPC: <a href="https://anpc.ro" className="underline">anpc.ro</a></p>
        </div>
      </Container>
    </section>
  );
}

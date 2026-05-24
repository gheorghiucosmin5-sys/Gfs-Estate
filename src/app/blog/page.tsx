import type { Metadata } from "next";
import { Suspense } from "react";
import Container from "@/components/ui/Container";
import NewsletterForm from "@/components/forms/NewsletterForm";
import BlogListing from "@/components/sections/BlogListing";

export const metadata: Metadata = {
  title: "Blog imobiliar — Noutăți și sfaturi GFS Estate",
  description:
    "Ghiduri de cumpărare, analize de piață, sfaturi juridice și noutăți despre piața imobiliară din București. De la experții GFS Estate.",
  openGraph: {
    title: "Blog imobiliar GFS Estate",
    description:
      "Tendințe, prețuri și ghiduri utile despre piața imobiliară din București.",
  },
};

export default function BlogPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-dark-900 via-brand-dark-800 to-brand-purple-800 pt-24 pb-14">
        <Container>
          <div className="max-w-2xl">
            <p className="text-brand-gold-500 text-sm font-semibold uppercase tracking-widest mb-3">
              Expertiză GFS Estate
            </p>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
              Noutăți și sfaturi de la experții imobiliari
            </h1>
            <p className="text-brand-purple-200 text-lg leading-relaxed">
              Tendințe de piață, ghiduri pentru cumpărători și vânzători, sfaturi juridice și
              analize actualizate din piața imobiliară a Bucureștiului.
            </p>
          </div>
        </Container>
      </section>

      {/* Listare cu filtre */}
      <Suspense
        fallback={
          <div className="py-20 text-center text-gray-400">Se încarcă articolele...</div>
        }
      >
        <BlogListing />
      </Suspense>

      {/* Newsletter */}
      <section
        className="py-16"
        style={{
          background: "linear-gradient(135deg, #1A0A2E 0%, #3B0764 50%, #2D1B55 100%)",
        }}
      >
        <Container>
          <div className="max-w-xl mx-auto text-center">
            <h2 className="font-serif text-2xl font-bold text-white mb-3">
              Rămâneți la curent cu piața imobiliară
            </h2>
            <p className="text-brand-purple-200 mb-7">
              Primiți lunar analize de preț, ghiduri și oferte exclusive direct în inbox.
              Fără spam.
            </p>
            <NewsletterForm />
          </div>
        </Container>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import TenantForm from "./Form";

export const metadata: Metadata = {
  title: "Fișa de chiriaș",
  description: "Completați profilul de chiriaș pentru a primi oferte potrivite.",
};

export default function ProfilChiriasPage() {
  return (
    <section className="py-16">
      <Container>
        <div className="max-w-xl mx-auto">
          <h1 className="font-serif text-3xl font-bold text-brand-dark-900 mb-6">Fișa de chiriaș</h1>
          <TenantForm />
        </div>
      </Container>
    </section>
  );
}

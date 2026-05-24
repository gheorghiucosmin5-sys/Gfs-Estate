import Link from "next/link";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

const services = [
  {
    icon: "🔑",
    title: "Cumpără o proprietate",
    description:
      "Găsim locuința sau investiția potrivită pentru bugetul și preferințele dumneavoastră.",
    cta: "Caută proprietăți",
    href: "/cumparare",
  },
  {
    icon: "💰",
    title: "Vinde proprietatea",
    description:
      "Evaluare gratuită, fotografii profesionale și expunere maximă pe toate platformele.",
    cta: "Solicită evaluare gratuită",
    href: "/vanzare",
  },
  {
    icon: "🏢",
    title: "Închiriază o proprietate",
    description:
      "Apartamente și case disponibile imediat, cu tot suportul juridic inclus.",
    cta: "Vezi ofertele de închiriere",
    href: "/inchiriere",
  },
  {
    icon: "⚙️",
    title: "Administrare proprietăți",
    description:
      "Gestionăm proprietatea dumneavoastră de la A la Z, cu rapoarte lunare clare.",
    cta: "Descoperă serviciul",
    href: "/administrare",
  },
];

export default function ServicesGrid() {
  return (
    <div>
      <div className="text-center mb-12">
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-brand-dark-900 mb-4">
          Ce putem face pentru dumneavoastră
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Oferim servicii complete de intermediere și administrare imobiliară în București și Ilfov.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((service) => (
          <Card
            key={service.href}
            hover
            padding="lg"
            className="flex flex-col"
          >
            <span className="text-4xl mb-4" aria-hidden="true">
              {service.icon}
            </span>
            <h3 className="font-serif text-xl font-bold text-brand-dark-900 mb-3">
              {service.title}
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed flex-1 mb-6">
              {service.description}
            </p>
            <Link href={service.href} aria-label={service.cta}>
              <Button variant="secondary" size="sm" fullWidth>
                {service.cta}
              </Button>
            </Link>
          </Card>
        ))}
      </div>
    </div>
  );
}

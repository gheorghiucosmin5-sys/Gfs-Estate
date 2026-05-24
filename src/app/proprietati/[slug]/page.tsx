import { notFound } from "next/navigation";
import { Metadata } from "next";
import {
  MapPin, Home, Square, Layers, Calendar, User, Phone, MessageCircle,
} from "lucide-react";
import Container from "@/components/ui/Container";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import PropertyGallery from "@/components/property/PropertyGallery";
import PropertyMobileBar from "@/components/property/PropertyMobileBar";
import ViewingBookingForm from "@/components/forms/ViewingBookingForm";
import { mockProperties, BadgeLabel } from "@/data/properties";

type BadgeVariant = "nou" | "exclusiv" | "redus" | "virtual-tour";

const badgeVariantMap: Record<BadgeLabel, BadgeVariant> = {
  NOU: "nou",
  EXCLUSIV: "exclusiv",
  REDUS: "redus",
  "TUR VIRTUAL": "virtual-tour",
};

function formatPrice(price: number, currency: string, transaction: string) {
  return transaction === "rent"
    ? `${price.toLocaleString("ro-RO")} ${currency}/lună`
    : `${price.toLocaleString("ro-RO")} ${currency}`;
}

export function generateStaticParams() {
  return mockProperties.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const property = mockProperties.find((p) => p.slug === params.slug);
  if (!property) return {};

  const desc =
    property.description ??
    `${property.title} — ${property.surface} mp, ${property.rooms} camere, ${property.neighborhood}. Disponibil prin GFS Estate.`;

  return {
    title: property.title,
    description: desc,
    openGraph: {
      title: `${property.title} | GFS Estate`,
      description: desc,
      images: [{ url: property.images[0] }],
    },
  };
}

function buildListingSchema(property: (typeof mockProperties)[number]) {
  const isForSale = property.transaction === "sale";
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: property.title,
    description:
      property.description ??
      `${property.title} — ${property.surface} mp, ${property.rooms} camere, ${property.neighborhood}.`,
    url: `https://gfsestate.ro/proprietati/${property.slug}`,
    image: property.images,
    datePosted: new Date().toISOString().split("T")[0],
    floorSize: {
      "@type": "QuantitativeValue",
      value: property.surface,
      unitCode: "MTK",
    },
    numberOfRooms: property.rooms,
    address: {
      "@type": "PostalAddress",
      streetAddress: property.address,
      addressLocality: property.neighborhood,
      addressRegion: "București",
      addressCountry: "RO",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: property.coordinates.lat,
      longitude: property.coordinates.lng,
    },
    offers: {
      "@type": "Offer",
      price: property.price,
      priceCurrency: property.currency,
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/UsedCondition",
      ...(isForSale ? {} : { priceSpecification: { "@type": "UnitPriceSpecification", referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" } } }),
    },
    broker: {
      "@type": "RealEstateAgent",
      "@id": "https://gfsestate.ro/#organization",
      name: "GFS Estate",
    },
  };
}

export default function PropertyPage({
  params,
}: {
  params: { slug: string };
}) {
  const property = mockProperties.find((p) => p.slug === params.slug);
  if (!property) notFound();

  const price = formatPrice(property.price, property.currency, property.transaction);
  const transactionLabel = property.transaction === "sale" ? "De vânzare" : "De închiriat";

  const stats = [
    { label: "Camere", value: `${property.rooms} ${property.rooms === 1 ? "cameră" : "camere"}`, Icon: Home },
    { label: "Suprafață", value: `${property.surface} mp`, Icon: Square },
    { label: "Etaj", value: property.floor, Icon: Layers },
    { label: "An construcție", value: String(property.yearBuilt), Icon: Calendar },
    { label: "Cartier", value: property.neighborhood, Icon: MapPin },
    { label: "Agent", value: property.agent, Icon: User },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildListingSchema(property)) }}
      />

      {/* Galerie */}
      <section className="pt-8 pb-2 bg-gray-50">
        <Container>
          <PropertyGallery images={property.images} title={property.title} />
        </Container>
      </section>

      {/* Bara mobilă sticky */}
      <PropertyMobileBar title={property.title} price={price} />

      {/* Conținut */}
      <section className="py-10 pb-28 lg:pb-10">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

            {/* Coloana stângă — detalii */}
            <div className="lg:col-span-2 space-y-8">

              {/* Titlu și preț */}
              <div>
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded bg-brand-purple-100 text-brand-purple-800">
                    {transactionLabel}
                  </span>
                  {property.badges.map((badge) => (
                    <Badge key={badge} variant={badgeVariantMap[badge]} />
                  ))}
                </div>

                <h1 className="font-serif text-2xl md:text-3xl font-bold text-brand-dark-900 mb-2">
                  {property.title}
                </h1>

                <p className="flex items-center gap-1.5 text-gray-500 mb-5">
                  <MapPin className="w-4 h-4 text-brand-purple-400 shrink-0" aria-hidden="true" />
                  {property.address}, {property.neighborhood}
                </p>

                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-bold text-brand-purple-800">
                    {price}
                  </span>
                  <span className="text-gray-400 text-sm">
                    {property.pricePerSqm.toLocaleString("ro-RO")} {property.currency}/mp
                  </span>
                </div>
              </div>

              {/* Statistici */}
              <Card padding="md">
                <h2 className="font-semibold text-brand-dark-900 mb-4">Detalii proprietate</h2>
                <dl className="grid grid-cols-2 sm:grid-cols-3 gap-5">
                  {stats.map(({ label, value, Icon }) => (
                    <div key={label}>
                      <dt className="flex items-center gap-1.5 text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                        <Icon className="w-3.5 h-3.5 text-brand-purple-400" aria-hidden="true" />
                        {label}
                      </dt>
                      <dd className="font-semibold text-brand-dark-900">{value}</dd>
                    </div>
                  ))}
                </dl>
              </Card>

              {/* Descriere */}
              {property.description && (
                <div>
                  <h2 className="font-serif text-xl font-bold text-brand-dark-900 mb-3">
                    Descriere
                  </h2>
                  <p className="text-gray-600 leading-relaxed">{property.description}</p>
                </div>
              )}

              {/* Facilități */}
              {property.features.length > 0 && (
                <div>
                  <h2 className="font-serif text-xl font-bold text-brand-dark-900 mb-4">
                    Facilități incluse
                  </h2>
                  <ul className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {property.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2 text-sm text-gray-700"
                      >
                        <span
                          className="w-2 h-2 rounded-full bg-brand-purple-400 shrink-0"
                          aria-hidden="true"
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Localizare */}
              <div>
                <h2 className="font-serif text-xl font-bold text-brand-dark-900 mb-4">
                  Localizare
                </h2>
                <div className="rounded-xl overflow-hidden border border-gray-200 h-56 bg-gradient-to-br from-brand-purple-50 to-brand-purple-100 flex flex-col items-center justify-center gap-2">
                  <MapPin className="w-8 h-8 text-brand-purple-400" aria-hidden="true" />
                  <p className="font-medium text-brand-dark-900">{property.neighborhood}, București</p>
                  <p className="text-xs text-gray-400">
                    {property.coordinates.lat.toFixed(4)}, {property.coordinates.lng.toFixed(4)}
                  </p>
                </div>
              </div>
            </div>

            {/* Coloana dreaptă — widget rezervare */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <Card padding="md">
                  <div className="text-2xl font-bold text-brand-purple-800 mb-0.5">
                    {price}
                  </div>
                  <div className="text-sm text-gray-400 mb-5">
                    {property.pricePerSqm.toLocaleString("ro-RO")} {property.currency}/mp
                  </div>

                  <div className="flex items-center gap-3 pb-5 mb-5 border-b border-gray-100">
                    <div className="w-9 h-9 rounded-full bg-brand-purple-100 flex items-center justify-center shrink-0">
                      <User className="w-4 h-4 text-brand-purple-800" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Agent responsabil</p>
                      <p className="font-semibold text-brand-dark-900 text-sm">
                        {property.agent}
                      </p>
                    </div>
                  </div>

                  {/* Butoane contact */}
                  <div className="flex flex-col gap-2.5 mb-6">
                    <a
                      href="tel:0770742476"
                      className="block w-full"
                      aria-label="Sunați agentul GFS Estate la 0770 742 476"
                    >
                      <Button variant="primary" fullWidth>
                        <Phone className="w-4 h-4" aria-hidden="true" />
                        0770 742 476
                      </Button>
                    </a>
                    <a
                      href={`https://wa.me/40770742476?text=${encodeURIComponent(
                        `Bună ziua, sunt interesat de: ${property.title}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full"
                      aria-label="Contactați pe WhatsApp"
                    >
                      <Button variant="whatsapp" fullWidth>
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        Scrie pe WhatsApp
                      </Button>
                    </a>
                  </div>

                  {/* Formular vizionare */}
                  <div className="border-t border-gray-100 pt-5">
                    <h2 className="text-sm font-semibold text-brand-dark-900 uppercase tracking-wider mb-4">
                      Programează o vizionare
                    </h2>
                    <ViewingBookingForm propertyTitle={property.title} />
                  </div>
                </Card>
              </div>
            </div>

          </div>
        </Container>
      </section>
    </>
  );
}

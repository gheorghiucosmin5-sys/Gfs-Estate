import Image from "next/image";
import Link from "next/link";
import { MapPin, Home, Square, Layers, User } from "lucide-react";
import Badge from "@/components/ui/Badge";
import { Property, BadgeLabel } from "@/data/properties";

type BadgeVariant = "nou" | "exclusiv" | "redus" | "virtual-tour";

const badgeVariantMap: Record<BadgeLabel, BadgeVariant> = {
  NOU:          "nou",
  EXCLUSIV:     "exclusiv",
  REDUS:        "redus",
  "TUR VIRTUAL":"virtual-tour",
};

function formatPrice(price: number, currency: string, transaction: string) {
  if (transaction === "rent") {
    return `${price.toLocaleString("ro-RO")} ${currency}/lună`;
  }
  return `${price.toLocaleString("ro-RO")} ${currency}`;
}

export default function PropertyCard({ property }: { property: Property }) {
  return (
    <Link
      href={`/proprietati/${property.slug}`}
      className="group block rounded-xl overflow-hidden shadow-sm border border-gray-100 bg-white hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5"
      aria-label={`${property.title} — ${formatPrice(property.price, property.currency, property.transaction)}`}
    >
      {/* Imagine */}
      <div className="relative h-52 overflow-hidden bg-gray-100">
        <Image
          src={property.images[0]}
          alt={property.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {property.badges.map((badge) => (
            <Badge key={badge} variant={badgeVariantMap[badge]} />
          ))}
        </div>
      </div>

      {/* Conținut */}
      <div className="p-4">
        <div className="flex items-baseline justify-between mb-1">
          <span className="text-xl font-bold text-brand-purple-800">
            {formatPrice(property.price, property.currency, property.transaction)}
          </span>
          <span className="text-xs text-gray-400">
            {property.pricePerSqm.toLocaleString("ro-RO")} {property.currency}/mp
          </span>
        </div>

        <h3 className="font-semibold text-brand-dark-900 mb-2 line-clamp-1 group-hover:text-brand-purple-800 transition-colors">
          {property.title}
        </h3>

        <p className="flex items-center gap-1 text-sm text-gray-500 mb-3">
          <MapPin className="w-3.5 h-3.5 shrink-0 text-brand-purple-400" aria-hidden="true" />
          {property.neighborhood} · {property.address}
        </p>

        <div className="flex items-center gap-4 text-sm text-gray-500 py-3 border-y border-gray-100">
          <span className="flex items-center gap-1">
            <Home className="w-4 h-4 text-gray-400" aria-hidden="true" />
            {property.rooms} {property.rooms === 1 ? "cameră" : "camere"}
          </span>
          <span className="flex items-center gap-1">
            <Square className="w-4 h-4 text-gray-400" aria-hidden="true" />
            {property.surface} mp
          </span>
          <span className="flex items-center gap-1">
            <Layers className="w-4 h-4 text-gray-400" aria-hidden="true" />
            Et. {property.floor}
          </span>
        </div>

        <div className="flex items-center justify-between mt-3">
          <span className="flex items-center gap-1.5 text-xs text-gray-400">
            <User className="w-3.5 h-3.5" aria-hidden="true" />
            {property.agent}
          </span>
          <span className="text-sm font-semibold text-brand-purple-700 group-hover:text-brand-purple-900 transition-colors">
            Vezi proprietatea →
          </span>
        </div>
      </div>
    </Link>
  );
}

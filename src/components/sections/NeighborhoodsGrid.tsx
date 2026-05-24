import Link from "next/link";
import { neighborhoods } from "@/data/neighborhoods";
import { MapPin, TrendingUp } from "lucide-react";

export default function NeighborhoodsGrid() {
  return (
    <div>
      <div className="text-center mb-12">
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-brand-dark-900 mb-4">
          Explorează cartierele Bucureștiului
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Fiecare cartier are personalitatea lui. Vă ajutăm să îl găsiți pe cel potrivit
          pentru stilul și bugetul dumneavoastră.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {neighborhoods.map((n) => (
          <Link
            key={n.slug}
            href={`/proprietati?cartier=${n.slug}`}
            className="group block rounded-xl border border-gray-200 bg-white p-6 hover:border-brand-purple-400 hover:shadow-md transition-all duration-200"
            aria-label={`Proprietăți în ${n.name}`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-brand-purple-600 shrink-0" aria-hidden="true" />
                <h3 className="font-serif text-xl font-bold text-brand-dark-900 group-hover:text-brand-purple-800 transition-colors">
                  {n.name}
                </h3>
              </div>
              <span className="text-xs font-medium bg-brand-purple-50 text-brand-purple-700 px-2 py-1 rounded-full">
                {n.count} proprietăți
              </span>
            </div>

            {n.description && (
              <p className="text-sm text-gray-500 mb-4 line-clamp-2">{n.description}</p>
            )}

            <div className="flex items-center gap-2 text-sm">
              <TrendingUp className="w-4 h-4 text-brand-gold-500" aria-hidden="true" />
              <span className="text-gray-600">
                {n.priceMin.toLocaleString("ro-RO")} – {n.priceMax.toLocaleString("ro-RO")} EUR/mp
              </span>
            </div>

            <p className="mt-4 text-sm font-semibold text-brand-purple-700 group-hover:text-brand-purple-900 transition-colors">
              Vezi proprietățile din acest cartier →
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}

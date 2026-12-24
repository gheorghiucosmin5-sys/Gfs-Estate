"use client";

import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { useCallback, useMemo } from "react";
import { X } from "lucide-react";
import PropertyCard from "./PropertyCard";
import Container from "@/components/ui/Container";
import { mockProperties } from "@/data/properties";

const NEIGHBORHOODS = [
  "Floreasca", "Dorobanți", "Pipera", "Cotroceni", "Militari", "Titan",
];

export default function PropertiesListing() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const tip = searchParams.get("tip") ?? "";
  const tipProprietate = searchParams.get("tip-proprietate") ?? "";
  const cartier = searchParams.get("cartier") ?? "";
  const camere = searchParams.get("camere") ?? "";
  const sortare = searchParams.get("sortare") ?? "newest";

  const updateFilter = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) params.set(key, value);
      else params.delete(key);
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [searchParams, router, pathname]
  );

  const clearAllFilters = useCallback(() => {
    router.replace(pathname, { scroll: false });
  }, [router, pathname]);

  const filtered = useMemo(() => {
    let result = [...mockProperties];

    if (tip === "sale") result = result.filter((p) => p.transaction === "sale");
    else if (tip === "rent") result = result.filter((p) => p.transaction === "rent");

    if (tipProprietate) result = result.filter((p) => p.type === tipProprietate);

    if (cartier) result = result.filter((p) => p.neighborhood === cartier);

    if (camere) {
      const n = parseInt(camere, 10);
      result =
        n >= 4
          ? result.filter((p) => p.rooms >= 4)
          : result.filter((p) => p.rooms === n);
    }

    if (sortare === "price-asc") result.sort((a, b) => a.price - b.price);
    else if (sortare === "price-desc") result.sort((a, b) => b.price - a.price);

    return result;
  }, [tip, tipProprietate, cartier, camere, sortare]);

  const hasActiveFilters = tip || tipProprietate || cartier || camere;

  return (
    <>
      {/* Bară filtre — sticky sub header */}
      <div className="sticky top-16 z-20 bg-white border-b border-gray-200 shadow-sm">
        <Container className="py-4 space-y-3">
          {/* Tip tranzacție */}
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filtrează după tip tranzacție"
          >
            {[
              { value: "", label: "Toate" },
              { value: "sale", label: "De vânzare" },
              { value: "rent", label: "De închiriat" },
            ].map(({ value, label }) => (
              <button
                key={value}
                role="tab"
                aria-selected={tip === value}
                onClick={() => updateFilter("tip", value)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                  tip === value
                    ? "bg-brand-purple-800 text-white shadow-sm"
                    : "bg-gray-100 text-gray-600 hover:bg-brand-purple-50 hover:text-brand-purple-800"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Filtre secundare */}
          <div className="flex flex-wrap items-center gap-3">
            <select
              value={tipProprietate}
              onChange={(e) => updateFilter("tip-proprietate", e.target.value)}
              aria-label="Filtrează după tip proprietate"
              className="px-3 py-2 rounded-lg border border-gray-300 text-sm text-brand-dark-900 bg-white outline-none focus:ring-2 focus:ring-brand-purple-600 focus:border-transparent"
            >
              <option value="">Tip proprietate</option>
              <option value="apartment">Apartament</option>
              <option value="house">Casă / Vilă</option>
              <option value="studio">Garsonieră</option>
            </select>

            <select
              value={cartier}
              onChange={(e) => updateFilter("cartier", e.target.value)}
              aria-label="Filtrează după cartier"
              className="px-3 py-2 rounded-lg border border-gray-300 text-sm text-brand-dark-900 bg-white outline-none focus:ring-2 focus:ring-brand-purple-600 focus:border-transparent"
            >
              <option value="">Cartier</option>
              {NEIGHBORHOODS.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>

            <select
              value={camere}
              onChange={(e) => updateFilter("camere", e.target.value)}
              aria-label="Filtrează după număr de camere"
              className="px-3 py-2 rounded-lg border border-gray-300 text-sm text-brand-dark-900 bg-white outline-none focus:ring-2 focus:ring-brand-purple-600 focus:border-transparent"
            >
              <option value="">Nr. camere</option>
              <option value="1">1 cameră</option>
              <option value="2">2 camere</option>
              <option value="3">3 camere</option>
              <option value="4">4+ camere</option>
            </select>

            <select
              value={sortare}
              onChange={(e) => updateFilter("sortare", e.target.value)}
              aria-label="Sortează rezultatele"
              className="ml-auto px-3 py-2 rounded-lg border border-gray-300 text-sm text-brand-dark-900 bg-white outline-none focus:ring-2 focus:ring-brand-purple-600 focus:border-transparent"
            >
              <option value="newest">Cele mai noi</option>
              <option value="price-asc">Preț crescător</option>
              <option value="price-desc">Preț descrescător</option>
            </select>

            {hasActiveFilters && (
              <button
                onClick={clearAllFilters}
                className="flex items-center gap-1 text-sm text-gray-500 hover:text-brand-purple-800 transition-colors"
                aria-label="Șterge toate filtrele active"
              >
                <X className="w-4 h-4" aria-hidden="true" />
                Șterge filtrele
              </button>
            )}
          </div>
        </Container>
      </div>

      {/* Rezultate */}
      <Container className="py-8">
        <p className="text-sm text-gray-500 mb-6">
          <span className="font-semibold text-brand-dark-900">{filtered.length}</span>{" "}
          {filtered.length === 1 ? "proprietate găsită" : "proprietăți găsite"}
        </p>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg mb-4">
              Contactați-ne la 0770 742 476 pentru ofertele disponibile.
            </p>
            <button
              onClick={clearAllFilters}
              className="text-brand-purple-800 font-semibold hover:underline"
            >
              Șterge filtrele și caută din nou
            </button>
          </div>
        )}
      </Container>
    </>
  );
}

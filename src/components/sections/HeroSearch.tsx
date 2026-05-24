"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import Button from "@/components/ui/Button";

const tabs = [
  { label: "Cumpără",      href: "/cumparare",    filter: "sale" },
  { label: "Închiriază",   href: "/inchiriere",   filter: "rent" },
  { label: "Vinde",        href: "/vanzare",      filter: null  },
  { label: "Administrare", href: "/administrare", filter: null  },
];

export default function HeroSearch() {
  const [activeTab, setActiveTab] = useState(0);
  const [query, setQuery] = useState("");
  const router = useRouter();

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const tab = tabs[activeTab];
    if (tab.filter) {
      const params = query ? `?q=${encodeURIComponent(query)}&tip=${tab.filter}` : `?tip=${tab.filter}`;
      router.push(`/proprietati${params}`);
    } else {
      router.push(tab.href);
    }
  }

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden" aria-label="Hero">
      {/* Imagine fundal */}
      <Image
        src="https://picsum.photos/seed/bucharest-skyline/1920/1080"
        alt="Skyline București"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />

      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-dark-900/85 via-brand-dark-900/70 to-brand-dark-900/50" />

      {/* Conținut */}
      <div className="relative z-10 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-3xl">
            {/* H1 */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Proprietatea potrivită.{" "}
              <span className="text-brand-gold-400">Partenerul de încredere.</span>
            </h1>

            {/* Subtitlu */}
            <p className="text-lg sm:text-xl text-gray-200 leading-relaxed mb-10 max-w-2xl">
              GFS Estate vă ghidează în fiecare etapă — de la prima vizionare până la
              semnarea contractului. Cumpărare, vânzare, închiriere sau administrare:
              suntem alături de dumneavoastră.
            </p>

            {/* Search box */}
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
              {/* Tabs */}
              <div className="flex border-b border-gray-100" role="tablist" aria-label="Tip serviciu">
                {tabs.map((tab, i) => (
                  <button
                    key={tab.label}
                    role="tab"
                    aria-selected={activeTab === i}
                    onClick={() => setActiveTab(i)}
                    className={`flex-1 py-3.5 text-sm font-semibold transition-colors ${
                      activeTab === i
                        ? "text-brand-purple-800 border-b-2 border-brand-purple-800 bg-brand-purple-50"
                        : "text-gray-500 hover:text-brand-purple-700"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Search input */}
              <form onSubmit={handleSearch} className="flex items-center gap-3 p-4">
                <label htmlFor="hero-search" className="sr-only">
                  Caută proprietăți
                </label>
                <Search className="w-5 h-5 text-gray-400 shrink-0 ml-1" aria-hidden="true" />
                <input
                  id="hero-search"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Caută după cartier, stradă sau tip proprietate..."
                  className="flex-1 text-base text-brand-dark-900 placeholder:text-gray-400 outline-none"
                />
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  aria-label="Caută proprietăți disponibile"
                >
                  Caută proprietăți
                </Button>
              </form>
            </div>

            {/* CTA secundar */}
            <div className="mt-6">
              <Link
                href="/contact"
                className="text-gray-200 hover:text-white font-medium transition-colors underline-offset-4 hover:underline"
              >
                Solicită o consultanță gratuită →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

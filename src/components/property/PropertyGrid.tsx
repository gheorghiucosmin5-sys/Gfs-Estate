"use client";

import { useState } from "react";
import Link from "next/link";
import PropertyCard from "./PropertyCard";
import Button from "@/components/ui/Button";
import { mockProperties, Transaction } from "@/data/properties";

type Tab = "all" | Transaction;

const tabs: { value: Tab; label: string }[] = [
  { value: "all",  label: "Toate" },
  { value: "sale", label: "De vânzare" },
  { value: "rent", label: "De închiriat" },
];

export default function PropertyGrid() {
  const [activeTab, setActiveTab] = useState<Tab>("all");

  const filtered =
    activeTab === "all"
      ? mockProperties.slice(0, 6)
      : mockProperties.filter((p) => p.transaction === activeTab).slice(0, 6);

  return (
    <div>
      {/* Tabs */}
      <div
        className="flex gap-2 mb-8"
        role="tablist"
        aria-label="Filtrează după tip tranzacție"
      >
        {tabs.map((tab) => (
          <button
            key={tab.value}
            role="tab"
            aria-selected={activeTab === tab.value}
            onClick={() => setActiveTab(tab.value)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
              activeTab === tab.value
                ? "bg-brand-purple-800 text-white shadow-sm"
                : "bg-gray-100 text-gray-600 hover:bg-brand-purple-50 hover:text-brand-purple-800"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>

      {/* CTA */}
      <div className="text-center mt-12">
        <Link href="/proprietati" aria-label="Vezi toate proprietățile disponibile">
          <Button variant="secondary" size="lg">
            Vezi toate proprietățile disponibile
          </Button>
        </Link>
      </div>
    </div>
  );
}

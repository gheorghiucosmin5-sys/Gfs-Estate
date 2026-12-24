export type Transaction = "sale" | "rent";
export type PropertyType = "apartment" | "house" | "studio";
export type BadgeLabel = "NOU" | "EXCLUSIV" | "REDUS" | "TUR VIRTUAL";

export interface Property {
  id: string;
  slug: string;
  title: string;
  type: PropertyType;
  transaction: Transaction;
  price: number;
  currency: "EUR" | "RON";
  pricePerSqm: number;
  surface: number;
  rooms: number;
  floor: string;
  yearBuilt: number;
  neighborhood: string;
  address: string;
  coordinates?: { lat: number; lng: number };
  badges: BadgeLabel[];
  images: string[];
  agent: string;
  features: string[];
  description?: string;
}

// Preluate din anunțurile publice GFS Estate de pe Storia (verificate 24.12.2026)
export const mockProperties: Property[] = [
  {
    id: "10642070", slug: "garsoniera-exigent-plaza-faza-2", title: "Garsonieră Exigent Faza 2, priveliște Parcul Liniei, parcare",
    type: "studio", transaction: "sale", price: 135000, currency: "EUR", pricePerSqm: 3857,
    surface: 35, rooms: 1, floor: "peste 10 din 12", yearBuilt: 2020, neighborhood: "Militari", address: "Str. Sergent Alexandru Cutieru",
    badges: [], images: ["/anunturi/a1.jpg", "/anunturi/a2.jpg", "/anunturi/a3.jpg"], agent: "GFS Estate",
    features: ["Balcon", "Lift", "Bucătărie separată", "Aer condiționat", "Centrală pe gaz", "Mobilată și utilată"],
  },
  {
    id: "IDJ4a3", slug: "apartament-3-camere-lujerului", title: "Apartament 3 camere Lujerului, 1 minut de metrou, parcare",
    type: "apartment", transaction: "sale", price: 165000, currency: "EUR", pricePerSqm: 2357,
    surface: 70, rooms: 3, floor: "3 din 9", yearBuilt: 1966, neighborhood: "Militari", address: "Str. Partizanilor",
    badges: [], images: ["/anunturi/b1.jpg", "/anunturi/b2.jpg", "/anunturi/b3.jpg"], agent: "GFS Estate",
    features: ["Balcon", "Lift", "Bucătărie separată", "Aer condiționat", "Mobilat și utilat"],
  },
];

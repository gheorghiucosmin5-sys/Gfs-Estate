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
  coordinates: { lat: number; lng: number };
  badges: BadgeLabel[];
  images: string[];
  agent: string;
  features: string[];
  description?: string;
}

export const mockProperties: Property[] = [];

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

export const mockProperties: Property[] = [
  {
    id: "1",
    slug: "apartament-3-camere-floreasca",
    title: "Apartament 3 camere, Floreasca",
    type: "apartment",
    transaction: "sale",
    price: 185000,
    currency: "EUR",
    pricePerSqm: 2850,
    surface: 65,
    rooms: 3,
    floor: "4/8",
    yearBuilt: 2018,
    neighborhood: "Floreasca",
    address: "Str. Glinka, Sector 1",
    coordinates: { lat: 44.4625, lng: 26.1018 },
    badges: ["EXCLUSIV", "TUR VIRTUAL"],
    images: [
      "https://picsum.photos/seed/apt1a/800/600",
      "https://picsum.photos/seed/apt1b/800/600",
    ],
    agent: "Andreea Popescu",
    features: ["Parcare", "Terasă", "Centrală proprie", "Aer condiționat"],
    description:
      "Apartament luminos, complet renovat, în bloc nou 2018. Vedere panoramică, finisaje premium.",
  },
  {
    id: "2",
    slug: "apartament-2-camere-dorobanti",
    title: "Apartament 2 camere, Dorobanți",
    type: "apartment",
    transaction: "sale",
    price: 145000,
    currency: "EUR",
    pricePerSqm: 2900,
    surface: 50,
    rooms: 2,
    floor: "2/6",
    yearBuilt: 2020,
    neighborhood: "Dorobanți",
    address: "Bd. Aviatorilor, Sector 1",
    coordinates: { lat: 44.4662, lng: 26.0887 },
    badges: ["NOU"],
    images: [
      "https://picsum.photos/seed/apt2a/800/600",
      "https://picsum.photos/seed/apt2b/800/600",
    ],
    agent: "Mihai Ionescu",
    features: ["Garaj", "Centrală proprie", "Balcon", "Aer condiționat"],
    description:
      "Apartament modern în zona de top Dorobanți. Acces rapid la mijloacele de transport.",
  },
  {
    id: "3",
    slug: "vila-pipera-curte",
    title: "Vilă 5 camere cu curte, Pipera",
    type: "house",
    transaction: "sale",
    price: 380000,
    currency: "EUR",
    pricePerSqm: 2000,
    surface: 190,
    rooms: 5,
    floor: "P+1",
    yearBuilt: 2016,
    neighborhood: "Pipera",
    address: "Str. Pipera, Voluntari",
    coordinates: { lat: 44.4937, lng: 26.1258 },
    badges: ["EXCLUSIV"],
    images: [
      "https://picsum.photos/seed/house3a/800/600",
      "https://picsum.photos/seed/house3b/800/600",
    ],
    agent: "Elena Constantin",
    features: ["Grădină 300mp", "Garaj dublu", "Piscină", "Sistem alarma", "Panouri solare"],
    description:
      "Vilă exclusivistă în zona Pipera. Finisaje de lux, grădină amenajată, cartier liniștit.",
  },
  {
    id: "4",
    slug: "apartament-3-camere-cotroceni",
    title: "Apartament 3 camere, Cotroceni",
    type: "apartment",
    transaction: "sale",
    price: 210000,
    currency: "EUR",
    pricePerSqm: 3000,
    surface: 70,
    rooms: 3,
    floor: "1/4",
    yearBuilt: 2019,
    neighborhood: "Cotroceni",
    address: "Str. Doctor Leonte, Sector 5",
    coordinates: { lat: 44.4326, lng: 26.0714 },
    badges: ["TUR VIRTUAL"],
    images: [
      "https://picsum.photos/seed/apt4a/800/600",
      "https://picsum.photos/seed/apt4b/800/600",
    ],
    agent: "Andreea Popescu",
    features: ["Parcare", "Centrală proprie", "Dressing", "Balcon"],
    description:
      "Apartament elegant în inima cartierului Cotroceni. Aproape de Parcul Cișmigiu și Universitate.",
  },
  {
    id: "5",
    slug: "garsoniera-militari-inchiriere",
    title: "Garsonieră, Militari",
    type: "studio",
    transaction: "rent",
    price: 350,
    currency: "EUR",
    pricePerSqm: 14,
    surface: 25,
    rooms: 1,
    floor: "3/10",
    yearBuilt: 2015,
    neighborhood: "Militari",
    address: "Bd. Iuliu Maniu, Sector 6",
    coordinates: { lat: 44.4348, lng: 25.9887 },
    badges: ["NOU"],
    images: [
      "https://picsum.photos/seed/studio5a/800/600",
      "https://picsum.photos/seed/studio5b/800/600",
    ],
    agent: "Mihai Ionescu",
    features: ["Mobilat complet", "Utilat", "Aer condiționat", "Internet inclus"],
    description:
      "Garsonieră modernă, complet mobilată și utilată. Ideal pentru studenți sau tineri profesioniști.",
  },
  {
    id: "6",
    slug: "apartament-2-camere-titan-inchiriere",
    title: "Apartament 2 camere, Titan",
    type: "apartment",
    transaction: "rent",
    price: 550,
    currency: "EUR",
    pricePerSqm: 11,
    surface: 50,
    rooms: 2,
    floor: "5/9",
    yearBuilt: 2017,
    neighborhood: "Titan",
    address: "Str. Doamna Ghica, Sector 3",
    coordinates: { lat: 44.4088, lng: 26.1628 },
    badges: ["REDUS"],
    images: [
      "https://picsum.photos/seed/apt6a/800/600",
      "https://picsum.photos/seed/apt6b/800/600",
    ],
    agent: "Elena Constantin",
    features: ["Parcare subterană", "Mobilat partial", "Lift", "Interfon video"],
    description:
      "Apartament spațios în Titan, aproape de parcul IOR. Prețul a fost redus — disponibil imediat.",
  },
];

export interface Neighborhood {
  slug: string;
  name: string;
  priceMin: number;
  priceMax: number;
  count: number;
  description?: string;
}

export const neighborhoods: Neighborhood[] = [
  {
    slug: "floreasca",
    name: "Floreasca",
    priceMin: 2800,
    priceMax: 3500,
    count: 24,
    description: "Cartier premium cu lacul Floreasca, restaurante și acces rapid la centru.",
  },
  {
    slug: "dorobanti",
    name: "Dorobanți",
    priceMin: 2600,
    priceMax: 3200,
    count: 17,
    description: "Una dintre cele mai căutate zone rezidențiale, aproape de Piața Victoriei.",
  },
  {
    slug: "pipera",
    name: "Pipera",
    priceMin: 1800,
    priceMax: 2400,
    count: 31,
    description: "Hub de birouri și vile, cu acces la metrou și autostradă.",
  },
  {
    slug: "cotroceni",
    name: "Cotroceni",
    priceMin: 2400,
    priceMax: 3000,
    count: 12,
    description: "Cartier istoric și liniștit, aproape de Palatul Cotroceni și universități.",
  },
  {
    slug: "militari",
    name: "Militari",
    priceMin: 1400,
    priceMax: 1900,
    count: 45,
    description: "Cel mai mare cartier din București, cu acces excelent la metrou.",
  },
  {
    slug: "titan",
    name: "Titan",
    priceMin: 1300,
    priceMax: 1700,
    count: 38,
    description: "Cartier verde cu Parcul IOR, prețuri accesibile și comunitate activă.",
  },
];

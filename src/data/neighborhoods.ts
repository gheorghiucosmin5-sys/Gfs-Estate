export interface Neighborhood {
  slug: string;
  name: string;
  description?: string;
}

export const neighborhoods: Neighborhood[] = [
  {
    slug: "floreasca",
    name: "Floreasca",
    description: "Cartier premium cu lacul Floreasca, restaurante și acces rapid la centru.",
  },
  {
    slug: "dorobanti",
    name: "Dorobanți",
    description: "Una dintre cele mai căutate zone rezidențiale, aproape de Piața Victoriei.",
  },
  {
    slug: "pipera",
    name: "Pipera",
    description: "Hub de birouri și vile, cu acces la metrou și autostradă.",
  },
  {
    slug: "cotroceni",
    name: "Cotroceni",
    description: "Cartier istoric și liniștit, aproape de Palatul Cotroceni și universități.",
  },
  {
    slug: "militari",
    name: "Militari",
    description: "Cel mai mare cartier din București, cu acces excelent la metrou.",
  },
  {
    slug: "titan",
    name: "Titan",
    description: "Cartier verde cu Parcul IOR, prețuri accesibile și comunitate activă.",
  },
];

export interface TeamMember {
  nume: string;
  titlu: string;
  specializare: string;
  licenta: string;
  telefon: string;
  email: string;
  image: string;
  experienta: string;
}

export const team: TeamMember[] = [
  {
    nume: "Andreea Popescu",
    titlu: "Director & Agent Senior",
    specializare: "Floreasca, Dorobanți, Herăstrău",
    licenta: "ANAISC nr. 12345",
    telefon: "0712 000 001",
    email: "andreea@gfsestate.ro",
    image: "https://picsum.photos/seed/agent-andreea/400/400",
    experienta: "10 ani",
  },
  {
    nume: "Mihai Ionescu",
    titlu: "Agent Imobiliar Senior",
    specializare: "Pipera, Voluntari, Ilfov",
    licenta: "ANAISC nr. 12346",
    telefon: "0712 000 002",
    email: "mihai@gfsestate.ro",
    image: "https://picsum.photos/seed/agent-mihai/400/400",
    experienta: "7 ani",
  },
  {
    nume: "Elena Constantin",
    titlu: "Agent Imobiliar",
    specializare: "Cotroceni, Militari, Drumul Taberei",
    licenta: "ANAISC nr. 12347",
    telefon: "0712 000 003",
    email: "elena@gfsestate.ro",
    image: "https://picsum.photos/seed/agent-elena/400/400",
    experienta: "5 ani",
  },
  {
    nume: "Alexandru Marin",
    titlu: "Agent Imobiliar",
    specializare: "Titan, Vitan, Berceni, Sector 3",
    licenta: "ANAISC nr. 12348",
    telefon: "0712 000 004",
    email: "alex@gfsestate.ro",
    image: "https://picsum.photos/seed/agent-alex/400/400",
    experienta: "4 ani",
  },
];

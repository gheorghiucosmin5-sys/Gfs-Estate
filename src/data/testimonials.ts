export interface Testimonial {
  text: string;
  author: string;
  role: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    text: "Am cumpărat primul meu apartament prin GFS Estate și m-am simțit în permanență informat și protejat. Agentul a negociat un preț cu 4% sub oferta inițială. Recomand cu toată încrederea.",
    author: "Andrei M.",
    role: "Cumpărător apartament 2 camere, Floreasca",
    rating: 5,
  },
  {
    text: "Am vândut apartamentul în 22 de zile, la prețul pe care mi l-am dorit. Fotografiile profesionale și promovarea pe toate platformele au făcut diferența față de tentativele anterioare.",
    author: "Elena D.",
    role: "Vânzătoare apartament 3 camere, Dorobanți",
    rating: 5,
  },
  {
    text: "Locuiesc în Germania de 8 ani și GFS Estate administrează două apartamente ale mele din București. Primesc chirie la timp, raport lunar și nu am nicio bătaie de cap. Este exact ce căutam.",
    author: "Mihai P.",
    role: "Proprietar 2 apartamente — Berlin, Germania",
    rating: 5,
  },
];

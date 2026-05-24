export type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string; source?: string };

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: number;
  publishedAt: string;
  image: string;
  author: string;
  tags: string[];
  content: ContentBlock[];
}

export const CATEGORIES = ["Toate", "Ghiduri", "Piața imobiliară", "Administrare", "Juridic & Financiar"];

export const mockBlogPosts: BlogPost[] = [
  {
    id: "1",
    slug: "cum-sa-cumperi-primul-apartament-bucuresti",
    title: "Ghidul complet pentru cumpărarea primului apartament în București",
    excerpt:
      "Tot ce trebuie să știi înainte să faci cea mai importantă investiție din viața ta: de la alegerea cartierului la semnarea actelor.",
    category: "Ghiduri",
    readTime: 8,
    publishedAt: "2025-05-15",
    image: "https://picsum.photos/seed/blog1/1200/600",
    author: "Andreea Popescu",
    tags: ["cumpărare", "primul apartament", "București", "ghid"],
    content: [
      {
        type: "paragraph",
        text: "Cumpărarea primului apartament este una dintre cele mai importante decizii financiare din viața unui om. În București, piața imobiliară este dinamică și diversă — ceea ce poate fi atât o oportunitate, cât și o sursă de confuzie pentru un cumpărător la primul contact. Acest ghid vă îndrumă pas cu pas.",
      },
      { type: "heading", level: 2, text: "Pasul 1: Stabilirea bugetului real" },
      {
        type: "paragraph",
        text: "Înainte de orice vizionare, trebuie să știți exact cât puteți cheltui. Bugetul real include nu doar prețul proprietății, ci și costurile adiacente: taxele notariale (aproximativ 1,5–2% din prețul de vânzare), comisionul agenției (dacă este plătit de cumpărător), eventualele lucrări de renovare și taxa de înregistrare.",
      },
      {
        type: "list",
        items: [
          "Prețul de achiziție al proprietății",
          "Taxă notarială: ~1,5–2% din valoarea tranzacției",
          "Taxă de intabulare: ~0,5% din valoarea imobilului",
          "Rezervă pentru renovări și mobilare (dacă este cazul)",
          "Fond de urgență: minimum 3 luni de rate",
        ],
      },
      { type: "heading", level: 2, text: "Pasul 2: Alegerea cartierului potrivit" },
      {
        type: "paragraph",
        text: "Fiecare cartier din București are personalitatea sa. Floreasca și Dorobanți oferă infrastructură premium și acces la zone verzi, dar la prețuri mai ridicate (2.600–3.500 EUR/mp). Pipera și Voluntari sunt atractive pentru tineri profesioniști din IT. Cotroceni combinată cu proximitatea față de universități este ideală pentru familii. Titan și Militari oferă cea mai bună valoare preț-calitate.",
      },
      {
        type: "quote",
        text: "Nu cumpărați cel mai bun apartament dintr-un cartier prost — cumpărați cel mai slab apartament dintr-un cartier bun. Infrastructura și vecinii nu se pot schimba.",
        source: "Andreea Popescu, Director GFS Estate",
      },
      { type: "heading", level: 2, text: "Pasul 3: Ce să verificați înainte de ofertă" },
      {
        type: "list",
        items: [
          "Extras de carte funciară actualizat (maxim 30 de zile)",
          "Certificat fiscal pe proprietate — nu trebuie să existe datorii",
          "Autorizație de construire și procesul verbal de recepție",
          "Adeverință de la asociația de proprietari — fără restanțe",
          "Planul cadastral — suprafața din acte vs. suprafața reală",
          "Verificare ipoteci sau alte sarcini în cartea funciară",
        ],
      },
      { type: "heading", level: 2, text: "Pasul 4: Negocierea și antecontractul" },
      {
        type: "paragraph",
        text: "Odată ce ați găsit proprietatea dorită, negocierea este esențială. În medie, în piața actuală din București există o marjă de negociere de 3–7% față de prețul listat. Un agent cu experiență vă poate ajuta să negociați eficient fără să compromiteți relația cu vânzătorul. Antecontractul (sau promisiunea de vânzare-cumpărare) fixează prețul și protejează ambele părți.",
      },
      { type: "heading", level: 2, text: "Concluzie" },
      {
        type: "paragraph",
        text: "Cumpărarea unui apartament în București poate fi un proces simplu dacă sunteți bine pregătiți. Cu documentele în regulă, bugetul clarificat și un agent de încredere alături, tranzacția se poate finaliza în 30–45 de zile. Echipa GFS Estate este la dispoziția dumneavoastră pentru orice întrebare sau vizionare.",
      },
    ],
  },
  {
    id: "2",
    slug: "preturile-apartamentelor-bucuresti-2025",
    title: "Prețurile apartamentelor din București în 2025 — analiză pe cartiere",
    excerpt:
      "Cum au evoluat prețurile în Floreasca, Dorobanți, Pipera și celelalte zone în primul semestru din 2025.",
    category: "Piața imobiliară",
    readTime: 5,
    publishedAt: "2025-05-08",
    image: "https://picsum.photos/seed/blog2/1200/600",
    author: "Mihai Ionescu",
    tags: ["prețuri", "analiză piață", "2025", "cartiere București"],
    content: [
      {
        type: "paragraph",
        text: "Primul semestru din 2025 a confirmat tendința din ultimii ani: piața imobiliară din București rămâne robustă, cu creșteri moderate față de 2024. Inflația redusă și dobânzile în scădere la creditele ipotecare au menținut cererea activă. Iată o analiză detaliată pe principalele zone.",
      },
      { type: "heading", level: 2, text: "Floreasca & Dorobanți: zona premium stabilă" },
      {
        type: "paragraph",
        text: "Floreasca și Dorobanți rămân cele mai căutate zone rezidențiale din București, cu prețuri care variază între 2.800 și 3.500 EUR/mp util pentru apartamente în blocuri noi. Cererea vine în principal de la expați, antreprenori și persoane care valorifică investiții anterioare. Oferta limitată menține prețurile la un nivel ridicat, iar scăderile semnificative sunt puțin probabile pe termen scurt.",
      },
      { type: "heading", level: 2, text: "Pipera & Voluntari: zona IT-iștilor" },
      {
        type: "paragraph",
        text: "Pipera continuă să beneficieze de proximitatea față de marile companii tech și de extinderea metroului. Prețurile se situează între 1.800 și 2.400 EUR/mp, cu o ofertă mare de blocuri noi. Avertisment: calitatea finisajelor variază foarte mult de la un dezvoltator la altul — verificați cu atenție înainte de semnare.",
      },
      { type: "heading", level: 2, text: "Cotroceni, Grozăvești & Drumul Taberei" },
      {
        type: "paragraph",
        text: "Cotroceni a beneficiat de extinderea liniei de metrou și atrage tot mai mulți tineri profesioniști. Prețurile sunt între 2.400 și 3.000 EUR/mp. Drumul Taberei, legat acum de centru prin metroul M5, a înregistrat o creștere de 8% față de 2024, ajungând la 1.700–2.100 EUR/mp.",
      },
      { type: "heading", level: 2, text: "Titan, Vitan, Berceni: cel mai bun raport calitate-preț" },
      {
        type: "paragraph",
        text: "Sectoarele 3 și 4 oferă în continuare cele mai accesibile prețuri din București, cu apartamente de calitate bună între 1.300 și 1.900 EUR/mp. Proiectele noi din Berceni și Vitan atrag familii cu bugete medii. Investitorii care achiziționează pentru închiriere au randamente de 5–6,5% pe an în aceste zone.",
      },
      {
        type: "quote",
        text: "2025 este un an bun pentru cumpărători. Dobânzile au scăzut, oferta s-a diversificat, iar prețurile au evoluat mai lent decât veniturile. Fereastra de oportunitate este deschisă.",
        source: "Mihai Ionescu, Agent Senior GFS Estate",
      },
      { type: "heading", level: 2, text: "Concluzie: Ce urmează?" },
      {
        type: "paragraph",
        text: "Estimăm că prețurile vor continua să crească modest (3–5%) în semestrul II din 2025, susținute de cererea solidă și de continuarea proiectelor de infrastructură. Sectoarele cu acces nou la metrou (Drumul Taberei, Berceni) vor performa peste medie. Recomandăm achiziția în zone consolidate, evitând speculațiile în zone cu ofertă excesivă.",
      },
    ],
  },
  {
    id: "3",
    slug: "administrare-apartament-din-strainatate",
    title: "Cum îți administrezi apartamentul din București când locuiești în străinătate",
    excerpt:
      "Sfaturi practice pentru proprietarii din diaspora: ce trebuie să verifici, ce acte să ai și cum să alegi agenția potrivită.",
    category: "Administrare",
    readTime: 6,
    publishedAt: "2025-04-28",
    image: "https://picsum.photos/seed/blog3/1200/600",
    author: "Elena Constantin",
    tags: ["administrare", "diaspora", "închiriere", "proprietar"],
    content: [
      {
        type: "paragraph",
        text: "Aproximativ 4 milioane de români trăiesc în afara țării, mulți dintre ei cu proprietăți imobiliare în România pe care le dau spre închiriere sau le lasă neutilizate. Gestionarea unui apartament de la distanță ridică provocări reale: chiriaș de calitate, reparații neprevăzute, birocrație. Iată cum puteți simplifica tot procesul.",
      },
      { type: "heading", level: 2, text: "Ce riscuri apar fără administrare profesională" },
      {
        type: "list",
        items: [
          "Chirii neplătite sau plătite cu întârzieri repetate",
          "Deteriorări ale proprietății nesesizate la timp",
          "Întârzieri la asociația de proprietari — penalități acumulate",
          "Contract de închiriere nepotrivit — dificultate la evacuare",
          "Pierderea posibilității de a renegocia chiria la prețul pieței",
          "Consum nejustificat la utilități (furt de energie, scurgeri)",
        ],
      },
      { type: "heading", level: 2, text: "Ce documente trebuie să aveți în regulă" },
      {
        type: "paragraph",
        text: "Înainte de a pleca sau de a da proprietatea spre administrare, asigurați-vă că aveți la îndemână:",
      },
      {
        type: "list",
        items: [
          "Actul de proprietate (copie legalizată) la agenție",
          "Procură notarială pentru agentul sau agenția de administrare",
          "Contractul de închiriere înregistrat la ANAF (obligatoriu)",
          "Asigurare PAD + asigurare facultativă pentru daune",
          "Cont bancar român activ pentru viramente",
          "Adresa de email și număr de telefon actualizate la asociație",
        ],
      },
      { type: "heading", level: 2, text: "Cum funcționează administrarea prin GFS Estate" },
      {
        type: "paragraph",
        text: "GFS Estate preia integral responsabilitatea proprietății dumneavoastră. Căutăm chiriaș verificat (referințe + dovada veniturilor), semnăm contractul în baza procurii, colectăm chiria lunar și o virăm direct în contul dumneavoastră, oriunde vă aflați. Primiți un raport lunar PDF cu toate detaliile.",
      },
      {
        type: "quote",
        text: "Locuiesc în Germania de 8 ani și nu am nicio bătaie de cap. Chiria vine la timp, primesc raportul lunar și agenția rezolvă orice problemă fără să mă deranjeze cu lucruri mărunte.",
        source: "Mihai P., proprietar 2 apartamente — Berlin",
      },
      { type: "heading", level: 2, text: "Cum să alegi agenția de administrare potrivită" },
      {
        type: "list",
        items: [
          "Verificați dacă agenția este autorizată ANAISC",
          "Cereți referințe de la alți proprietari din diaspora",
          "Clarificați exact ce include serviciul și ce se facturează separat",
          "Asigurați-vă că primiți rapoarte periodice (lunar, trimestrial)",
          "Verificați modalitățile de comunicare (email, WhatsApp, videoconferință)",
          "Citiți cu atenție contractul de administrare înainte de semnare",
        ],
      },
    ],
  },
];

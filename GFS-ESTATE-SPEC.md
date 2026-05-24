# GFS ESTATE — Specificație Completă Site Web

> **Pentru Claude Code:** Acest document conține specificația completă pentru construirea site-ului GFS Estate, o agenție imobiliară din București. Citește tot documentul înainte să începi. Construiește pas cu pas, începând cu setup-ul și apoi Homepage-ul.

---

## 1. CONTEXT & OBIECTIVE

**Client:** GFS Estate — Agenție Imobiliară București, România
**Audiență:** Cumpărători, vânzători, chiriași, proprietari care vor administrare
**Limba site:** Română (cu versiune Engleză opțională în viitor)
**Obiectiv principal:** Generare leaduri (formulare contact, programări vizionare, cereri evaluare gratuită)

---

## 2. STACK TEHNOLOGIC

```
Framework:    Next.js 14 (App Router)
Styling:      Tailwind CSS
Iconuri:      lucide-react
Fonturi:      Playfair Display (titluri) + Inter (body) via next/font/google
Hartă:        Leaflet.js (react-leaflet)
Formulare:    react-hook-form + zod (validare)
Animații:     Framer Motion
SEO:          next-seo + JSON-LD schema
Limbă:        next-intl (pregătit pentru RO/EN)
Imagini:      next/image cu optimizare automată
Deployment:   Vercel (recomandat)
```

### Comenzi de Setup

```bash
npx create-next-app@latest gfs-estate --typescript --tailwind --app --src-dir --import-alias "@/*"
cd gfs-estate
npm install lucide-react framer-motion react-leaflet leaflet react-hook-form zod @hookform/resolvers next-intl next-seo
npm install -D @types/leaflet
```

---

## 3. SISTEM DE DESIGN

### Paleta de Culori (din logo-ul GFS Estate)

```css
/* tailwind.config.ts - extend colors */
colors: {
  brand: {
    purple: {
      50:  '#FAF5FF',
      100: '#F3E8FF',
      200: '#E9D5FF',
      300: '#D8B4FE',
      400: '#C084FC',
      500: '#A855F7',
      600: '#9333EA',  // accent principal
      700: '#7E22CE',
      800: '#6B21A8',  // PRIMARY (din logo)
      900: '#581C87',
      950: '#3B0764',
    },
    gold: {
      400: '#F5D78A',
      500: '#D4A843',  // accent secundar
      600: '#B8860B',
    },
    dark: {
      900: '#1A0A2E',
      800: '#2D1B55',
      700: '#3D2A6B',
    },
  },
}
```

### Tipografie

- **Titluri (H1, H2, H3):** Playfair Display, font-serif, font-weight 700
- **Body & UI:** Inter, font-sans, font-weight 400/500/600
- **Monospace (prețuri, date):** JetBrains Mono (opțional)

### Componente Reutilizabile de Construit

```
components/
├── ui/
│   ├── Button.tsx          (variante: primary, secondary, ghost, whatsapp)
│   ├── Input.tsx
│   ├── Select.tsx
│   ├── Card.tsx
│   ├── Badge.tsx           (variante: nou, exclusiv, redus, virtual-tour)
│   └── Container.tsx
├── layout/
│   ├── Header.tsx          (sticky, cu CTA telefon vizibil)
│   ├── Footer.tsx
│   ├── MobileMenu.tsx
│   └── WhatsAppFloat.tsx   (buton flotant colt dreapta-jos)
├── property/
│   ├── PropertyCard.tsx
│   ├── PropertyGrid.tsx
│   ├── PropertyMap.tsx
│   ├── PropertyFilters.tsx
│   ├── PropertyGallery.tsx
│   └── PropertyDetails.tsx
├── forms/
│   ├── ContactForm.tsx
│   ├── ValuationForm.tsx
│   ├── ViewingBookingForm.tsx
│   └── NewsletterForm.tsx
└── sections/
    ├── HeroSearch.tsx
    ├── StatsBar.tsx
    ├── ServicesGrid.tsx
    ├── NeighborhoodsGrid.tsx
    ├── Testimonials.tsx
    └── CTAStrip.tsx
```

---

## 4. STRUCTURA SITE-ULUI (App Router)

```
src/app/
├── layout.tsx              (Header + Footer + WhatsAppFloat global)
├── page.tsx                (Homepage — /)
├── cumparare/
│   └── page.tsx            (/cumparare)
├── vanzare/
│   └── page.tsx            (/vanzare)
├── inchiriere/
│   └── page.tsx            (/inchiriere)
├── administrare/
│   └── page.tsx            (/administrare)
├── proprietati/
│   ├── page.tsx            (/proprietati — listare cu filtre)
│   └── [slug]/
│       └── page.tsx        (/proprietati/[slug] — detaliu proprietate)
├── despre-noi/
│   └── page.tsx            (/despre-noi)
├── blog/
│   ├── page.tsx            (/blog)
│   └── [slug]/
│       └── page.tsx        (/blog/[slug])
├── contact/
│   └── page.tsx            (/contact)
├── api/
│   ├── contact/route.ts    (handler formular contact)
│   └── valuation/route.ts  (handler evaluare)
└── globals.css
```

---

## 5. HOMEPAGE — IMPLEMENTARE COMPLETĂ

> **Începe cu această pagină.** Folosește textele de mai jos exact așa cum sunt scrise.

### Secțiunile (în ordine)

#### 5.1 Hero Section
- Fundal: imagine full-width skyline București (folosește placeholder: `/images/hero-bucharest.jpg`)
- Overlay gradient violet-închis spre transparent
- **H1:** "Proprietatea potrivită. Partenerul de încredere."
- **Subtitlu:** "GFS Estate vă ghidează în fiecare etapă — de la prima vizionare până la semnarea contractului. Cumpărare, vânzare, închiriere sau administrare: suntem alături de dumneavoastră."
- Bara de căutare cu 4 tab-uri: Cumpără / Închiriază / Vinde / Administrare
- Placeholder input: "Caută după cartier, stradă sau tip proprietate..."
- **CTA primar:** "Caută proprietăți disponibile"
- **CTA secundar (link):** "Solicită o consultanță gratuită →"

#### 5.2 Stats Bar (animate la scroll cu Framer Motion)
- "500+ Proprietăți tranzacționate"
- "12 ani Experiență pe piața din București"
- "98% Clienți mulțumiți"
- "25+ Cartiere acoperite"

#### 5.3 Services Grid (4 carduri)
- **H2:** "Ce putem face pentru dumneavoastră"
- **Subtitlu:** "Oferim servicii complete de intermediere și administrare imobiliară în București și Ilfov."
- **Card Cumpărare:** "🔑 Cumpără o proprietate" — "Găsim locuința sau investiția potrivită pentru bugetul și preferințele dumneavoastră." — buton "Caută proprietăți" → `/cumparare`
- **Card Vânzare:** "💰 Vinde proprietatea" — "Evaluare gratuită, fotografii profesionale și expunere maximă pe toate platformele." — buton "Solicită evaluare gratuită" → `/vanzare`
- **Card Închiriere:** "🏢 Închiriază o proprietate" — "Apartamente și case disponibile imediat, cu tot suportul juridic inclus." — buton "Vezi ofertele de închiriere" → `/inchiriere`
- **Card Administrare:** "⚙️ Administrare proprietăți" — "Gestionăm proprietatea dumneavoastră de la A la Z, cu rapoarte lunare clare." — buton "Descoperă serviciul" → `/administrare`

#### 5.4 Proprietăți Recomandate
- **H2:** "Proprietăți selectate pentru dumneavoastră"
- **Subtitlu:** "Descoperă cele mai recente oferte disponibile în București — actualizate zilnic."
- Tab-uri: "Toate | De vânzare | De închiriat"
- Grid 3 coloane desktop / 1 coloană mobil — 6 proprietăți (folosește date mock)
- Pentru fiecare card: foto, badge (NOU/EXCLUSIV/REDUS/▶ TUR VIRTUAL), preț, preț/mp, cartier, mp, camere, etaj, agent, buton "Vezi proprietatea →"
- Sub grid, buton centrat: "Vezi toate proprietățile disponibile" → `/proprietati`

#### 5.5 De ce GFS Estate
- **H2:** "De ce să lucrați cu GFS Estate"
- **Subtitlu:** "Nu suntem doar o agenție imobiliară — suntem partenerul de care aveți nevoie pentru una dintre cele mai importante decizii financiare din viața dumneavoastră."
- Grid 3x2 cu 6 avantaje:
  1. 🏆 **Agenți licențiați ANAISC** — Toți agenții noștri dețin licențe valabile și respectă codul deontologic al profesiei. Transparență totală, fără surprize.
  2. 📍 **Expertiză locală profundă** — Cunoaștem fiecare cartier din București: prețuri reale, tendințe, avantaje și dezavantaje. Vă oferim informații pe care nu le găsiți pe platforme.
  3. 🎥 **Tururi virtuale 360°** — Fiecare proprietate este prezentată cu fotografii profesionale și tur virtual 3D. Economisiți timp și vizionați inteligent.
  4. 📋 **Suport juridic complet** — Vă asistăm în verificarea documentelor, la notar și în relația cu instituțiile. Nu vă lăsăm singuri în fața birocrației.
  5. 💬 **Răspuns în maximum 2 ore** — Fiecare mesaj, apel sau solicitare primește răspuns în cel mai scurt timp posibil. Disponibili telefonic și pe WhatsApp.
  6. 🌐 **Prezență pe toate platformele** — Proprietățile dumneavoastră sunt listate simultan pe Imobiliare.ro, Storia.ro, OLX și promovate pe Facebook & Instagram.

#### 5.6 Cartierele din București
- **H2:** "Explorează cartierele Bucureștiului"
- **Subtitlu:** "Fiecare cartier are personalitatea lui. Vă ajutăm să îl găsiți pe cel potrivit pentru stilul și bugetul dumneavoastră."
- Grid 6 cartiere (Floreasca, Dorobanți, Pipera, Cotroceni, Militari, Titan)
- Fiecare card: nume, preț mediu/mp, număr proprietăți disponibile, link "Vezi proprietățile din acest cartier →"

#### 5.7 Testimoniale (3 carduri)
- **H2:** "Ce spun clienții noștri"
- **Subtitlu:** "Peste 500 de familii și investitori au ales GFS Estate. Iată câteva din experiențele lor."
- 3 testimoniale (folosește textul exact din `data/testimonials.ts`)
- Link sub: "Citește toate recenziile pe Google →"

#### 5.8 Blog Preview
- **H2:** "Noutăți și sfaturi de la experții GFS Estate"
- **Subtitlu:** "Rămâneți informați cu privire la piața imobiliară din București — tendințe, prețuri și ghiduri utile."
- 3 carduri articole (mock data)
- Buton: "Vezi toate articolele" → `/blog`

#### 5.9 CTA Strip Final
- Fundal: gradient violet închis cu pattern subtil
- **H2:** "Gata să faceți următorul pas?"
- **Subtitlu:** "Consultanță gratuită, fără angajamente. Un agent GFS Estate vă contactează în maximum 2 ore."
- Buton primar: "Solicită consultanță gratuită"
- Text lângă: "sau sunați direct: 0700 000 000"
- Buton WhatsApp: "💬 Scrie-ne pe WhatsApp"

---

## 6. FOOTER (global)

```
Coloana 1: Logo GFS Estate + tagline "Partenerul dumneavoastră imobiliar în București."

Coloana 2: SERVICII
- Cumpărare proprietăți
- Vânzare proprietăți
- Închiriere proprietăți
- Administrare proprietăți

Coloana 3: COMPANIE
- Despre GFS Estate
- Echipa noastră
- Blog imobiliar
- Contact

Coloana 4: CONTACT
- 📞 0700 000 000
- ✉️ contact@gfsestate.ro
- 📍 Str. Exemplu nr. 10, Sector 1, București
- 🕐 L–V: 09:00–18:00 | Sâm: 10:00–14:00

Bara de jos:
© 2025 GFS Estate. Toate drepturile rezervate.
Politică de confidențialitate | Termeni și condiții | ANPC
Licență ANAISC nr. XXXX. Agenție imobiliară autorizată.
```

---

## 7. HEADER (global, sticky)

- Logo GFS Estate stânga
- Meniu central: Acasă | Cumpărare | Vânzare | Închiriere | Administrare | Proprietăți | Despre | Blog | Contact
- Dreapta: număr telefon clickabil + buton primar "Consultanță gratuită"
- Pe mobil: hamburger menu cu drawer din dreapta

---

## 8. CELE 9 PAGINI (rezumat structură)

### 8.1 `/cumparare` (Cumpără)
Hero + Filtre Avansate + Grid/Map Listări + Ghidul Cumpărătorului (PDF download) + Calculator Ipotecă + Widget Chat
**CTA:** Programează vizionare

### 8.2 `/vanzare` (Vinde)
Hero + Proces 5 pași (timeline) + **Formular Evaluare Gratuită** (CRITICAL) + Servicii Marketing + Studii de Caz + Echipa Agenți
**CTA:** Solicită evaluare gratuită

### 8.3 `/inchiriere` (Închiriază)
Header Dual (chiriaș vs proprietar) + Listări + Proces Închiriere + Beneficii Proprietar + Formular Listare + FAQ
**CTA:** Programează vizionare / Listează proprietatea

### 8.4 `/administrare` (Administrare)
Hero Emoțional + Ce Include + 3 Pachete Prețuri + Dashboard Preview + Formular Ofertă + Testimoniale Diaspora
**CTA:** Solicită ofertă administrare

### 8.5 `/proprietati` (Portofoliu)
Filtre Persistente + Grid/Map Toggle + Carduri Detaliate + Pagina individuală cu galerie, tur 360°, plan etaj, formular vizionare
**CTA:** Programează vizionare

### 8.6 `/despre-noi`
Povestea + Valori + Echipa (grid agenți) + Licențe ANAISC + Cifre + Parteneri (bănci, notari)
**CTA:** Contactează echipa

### 8.7 `/blog`
Categorii + Featured Article + Grid + Newsletter Signup + CTA-uri contextuale per articol
**CTA:** Abonare newsletter / CTA articol

### 8.8 `/contact`
Date Multicanal (telefon, WhatsApp, email, adresă) + Formular Inteligent + Google Maps + Directorul Agenților + Recenzii Google + FAQ
**CTA:** Trimitere formular

---

## 9. DATE MOCK (creează fișiere în `src/data/`)

### `src/data/properties.ts`
```typescript
export const mockProperties = [
  {
    id: '1',
    slug: 'apartament-3-camere-floreasca',
    title: 'Apartament 3 camere, Floreasca',
    type: 'apartment',
    transaction: 'sale',
    price: 185000,
    currency: 'EUR',
    pricePerSqm: 2850,
    surface: 65,
    rooms: 3,
    floor: '4/8',
    yearBuilt: 2018,
    neighborhood: 'Floreasca',
    address: 'Str. Glinka, Sector 1',
    coordinates: { lat: 44.4625, lng: 26.1018 },
    badges: ['EXCLUSIV', 'TUR VIRTUAL'],
    images: ['/images/properties/p1-1.jpg', '/images/properties/p1-2.jpg'],
    agent: 'Andreea Popescu',
    features: ['Parcare', 'Terasă', 'Centrală proprie', 'Aer condiționat'],
  },
  // ... adaugă 5-10 proprietăți mock similare în Dorobanți, Pipera, Cotroceni, etc.
];
```

### `src/data/neighborhoods.ts`
```typescript
export const neighborhoods = [
  { slug: 'floreasca', name: 'Floreasca', priceMin: 2800, priceMax: 3500, count: 24 },
  { slug: 'dorobanti', name: 'Dorobanți', priceMin: 2600, priceMax: 3200, count: 17 },
  { slug: 'pipera', name: 'Pipera', priceMin: 1800, priceMax: 2400, count: 31 },
  { slug: 'cotroceni', name: 'Cotroceni', priceMin: 2400, priceMax: 3000, count: 12 },
  { slug: 'militari', name: 'Militari', priceMin: 1400, priceMax: 1900, count: 45 },
  { slug: 'titan', name: 'Titan', priceMin: 1300, priceMax: 1700, count: 38 },
];
```

### `src/data/testimonials.ts`
```typescript
export const testimonials = [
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
```

---

## 10. CERINȚE TEHNICE OBLIGATORII

### SEO
- Meta tags personalizate per pagină (folosind `metadata` export din Next.js)
- Schema JSON-LD: `RealEstateAgent` + `LocalBusiness` pe toate paginile
- Schema `RealEstateListing` pe pagina individuală de proprietate
- Sitemap.xml automat (next-sitemap)
- robots.txt
- Open Graph + Twitter Cards pentru share-uri

### Performanță
- Toate imaginile prin `next/image` cu lazy loading
- Format WebP + fallback JPG
- Score Lighthouse target: 90+ pe toate metricile
- Font display: swap

### Accesibilitate
- Toate butoanele cu `aria-label`
- Contrast WCAG AA minim
- Navigare 100% funcțională cu tastatura
- Skip link "Sari la conținutul principal"

### Mobile-First
- Breakpoints Tailwind: sm (640px), md (768px), lg (1024px), xl (1280px)
- Touch targets minim 44x44px
- Buton WhatsApp flotant pe mobil
- Bara de jos sticky cu Call + WhatsApp pe paginile de proprietate

### Validare Formulare
- Validare client-side cu zod
- Mesaje de eroare în română
- Telefon: validare format +40 sau 07XX
- Email: validare format
- Onorea de protecție anti-spam (honeypot field)

---

## 11. ORDINEA DE IMPLEMENTARE (sugerată)

```
PASUL 1: Setup proiect + Tailwind config cu culorile brand
PASUL 2: Fonturi Playfair Display + Inter
PASUL 3: Componente UI de bază (Button, Input, Card, Badge, Container)
PASUL 4: Layout global (Header + Footer + WhatsAppFloat)
PASUL 5: Date mock (properties, neighborhoods, testimonials)
PASUL 6: HOMEPAGE complet (toate secțiunile, folosind textele de mai sus)
PASUL 7: Pagina /proprietati cu filtre + grid
PASUL 8: Pagina individuală proprietate /proprietati/[slug]
PASUL 9: Paginile servicii (/cumparare, /vanzare, /inchiriere, /administrare)
PASUL 10: /despre-noi
PASUL 11: /contact + API routes pentru formulare
PASUL 12: /blog + /blog/[slug]
PASUL 13: SEO (metadata, schema JSON-LD, sitemap)
PASUL 14: Testare mobile + optimizare performanță
```

---

## 12. NOTE FINALE

- **Logo:** Plasează logo-ul GFS Estate în `/public/logo.svg`. Folosește versiunea violet din branding.
- **Imagini placeholder:** Pentru dezvoltare folosește servicii ca `https://picsum.photos` sau `https://unsplash.com` (categoria architecture/real-estate)
- **Date contact:** Înlocuiește `0700 000 000` și `contact@gfsestate.ro` cu datele reale când le primești de la client
- **Licență ANAISC:** Adaugă numărul real de licență în footer când e disponibil
- **Google Analytics + Search Console:** Pregătește integrarea de la început

---

## 13. COMENZI UTILE PENTRU CLAUDE CODE

```bash
# Pentru a începe de la zero:
claude "Citește GFS-ESTATE-SPEC.md și începe cu PASUL 1: setup-ul proiectului"

# Pentru a continua pe componente specifice:
claude "Construiește Homepage-ul conform secțiunii 5 din GFS-ESTATE-SPEC.md"

# Pentru o pagină specifică:
claude "Construiește pagina /vanzare conform secțiunii 8.2 din GFS-ESTATE-SPEC.md"
```

---

**FINAL:** Site-ul trebuie să fie production-ready, rapid, accesibil și optimizat pentru conversie. Prioritează simplitatea și claritatea în fața efectelor vizuale exagerate. Publicul român imobiliar valorizează încrederea și profesionalismul.

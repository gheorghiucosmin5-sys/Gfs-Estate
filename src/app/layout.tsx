import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "GFS Estate — Agenție Imobiliară București",
    template: "%s | GFS Estate",
  },
  description:
    "GFS Estate vă ghidează în fiecare etapă — cumpărare, vânzare, închiriere sau administrare de proprietăți în București. Consultanță gratuită.",
  metadataBase: new URL("https://gfsestate.ro"),
  openGraph: {
    type: "website",
    locale: "ro_RO",
    siteName: "GFS Estate",
  },
  alternates: {
    canonical: "https://gfsestate.ro",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["RealEstateAgent", "LocalBusiness"],
      "@id": "https://gfsestate.ro/#organization",
      name: "GFS Estate",
      description:
        "Agenție imobiliară din București specializată în cumpărare, vânzare, închiriere și administrare de proprietăți rezidențiale și comerciale.",
      url: "https://gfsestate.ro",
      telephone: "+40770742476",
      email: "gfsestate2@gmail.com",
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:00",
          closes: "18:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Saturday",
          opens: "10:00",
          closes: "14:00",
        },
      ],
      priceRange: "€€",
      areaServed: {
        "@type": "City",
        name: "București",
        containedInPlace: {
          "@type": "Country",
          name: "România",
        },
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ro" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased bg-white text-brand-dark-900">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-50 bg-brand-purple-800 text-white px-4 py-2 rounded"
        >
          Sari la conținutul principal
        </a>
        <Header />
        <main id="main-content">
          {children}
        </main>
        <Footer />
        <WhatsAppFloat />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </body>
    </html>
  );
}

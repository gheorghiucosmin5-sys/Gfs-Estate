import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import Container from "@/components/ui/Container";

const servicii = [
  { href: "/cumparare",    label: "Cumpărare proprietăți" },
  { href: "/vanzare",      label: "Vânzare proprietăți" },
  { href: "/inchiriere",   label: "Închiriere proprietăți" },
  { href: "/administrare", label: "Administrare proprietăți" },
];

const companie = [
  { href: "/despre-noi", label: "Despre GFS Estate" },
  { href: "/despre-noi#echipa", label: "Echipa noastră" },
  { href: "/blog",       label: "Blog imobiliar" },
  { href: "/contact",    label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-brand-dark-900 text-gray-300">
      <Container>
        <div className="py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Coloana 1 — Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-brand-purple-600 flex items-center justify-center">
                <span className="text-white font-bold text-sm">G</span>
              </div>
              <span className="font-serif text-xl font-bold text-white">GFS Estate</span>
            </Link>
            <p className="text-sm leading-relaxed text-gray-400">
              Partenerul dumneavoastră imobiliar în București. Cumpărare, vânzare, închiriere și
              administrare de proprietăți.
            </p>
          </div>

          {/* Coloana 2 — Servicii */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Servicii
            </h3>
            <ul className="space-y-2.5">
              {servicii.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Coloana 3 — Companie */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Companie
            </h3>
            <ul className="space-y-2.5">
              {companie.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Coloana 4 — Contact */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Contact
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:0770742476"
                  aria-label="Telefon: 0770 742 476"
                  className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  0770 742 476
                </a>
              </li>
              <li>
                <a
                  href="mailto:gfsesatate2@gmail.com"
                  aria-label="Email: gfsesatate2@gmail.com"
                  className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  gfsesatate2@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-gray-400">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                Str. Exemplu nr. 10, Sector 1, București
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-400">
                <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                L–V: 09:00–18:00 | Sâm: 10:00–14:00
              </li>
            </ul>
          </div>
        </div>

        {/* Bara de jos */}
        <div className="border-t border-brand-dark-700 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© 2026 GFS Estate. Toate drepturile rezervate.</p>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/politica-confidentialitate" className="hover:text-gray-300 transition-colors">
              Politică de confidențialitate
            </Link>
            <span aria-hidden="true">|</span>
            <Link href="/termeni-conditii" className="hover:text-gray-300 transition-colors">
              Termeni și condiții
            </Link>
            <span aria-hidden="true">|</span>
            <a
              href="https://anpc.ro"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-300 transition-colors"
            >
              ANPC
            </a>
          </div>
          <p>Licență ANAISC nr. XXXX. Agenție imobiliară autorizată.</p>
        </div>
      </Container>
    </footer>
  );
}

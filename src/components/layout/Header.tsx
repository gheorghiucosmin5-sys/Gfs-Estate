"use client";

import { useState } from "react";
import Link from "next/link";
import { Phone, Menu } from "lucide-react";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import MobileMenu from "./MobileMenu";

const navLinks = [
  { href: "/cumparare",    label: "Cumpărare" },
  { href: "/vanzare",      label: "Vânzare" },
  { href: "/inchiriere",   label: "Închiriere" },
  { href: "/administrare", label: "Administrare" },
  { href: "/proprietati",  label: "Proprietăți" },
  { href: "/despre-noi",   label: "Despre noi" },
  { href: "/blog",         label: "Blog" },
  { href: "/contact",      label: "Contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
        <Container>
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link
              href="/"
              aria-label="GFS Estate — Acasă"
              className="flex items-center gap-2 shrink-0"
            >
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-brand-purple-800 flex items-center justify-center">
                  <span className="text-white font-bold text-sm leading-none">G</span>
                </div>
                <span className="font-serif text-xl font-bold text-brand-purple-800 hidden sm:block">
                  GFS Estate
                </span>
              </div>
            </Link>

            {/* Nav desktop */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="Navigare principală">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-3 py-2 text-sm font-medium text-brand-dark-800 rounded-lg hover:bg-brand-purple-50 hover:text-brand-purple-800 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Dreapta: telefon + CTA */}
            <div className="flex items-center gap-3">
              <a
                href="tel:0770742476"
                aria-label="Sună la 0770 742 476"
                className="hidden md:flex items-center gap-1.5 text-sm font-semibold text-brand-dark-800 hover:text-brand-purple-800 transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                0770 742 476
              </a>
              <Button
                variant="primary"
                size="sm"
                className="hidden md:inline-flex"
                aria-label="Solicită consultanță gratuită"
              >
                Consultanță gratuită
              </Button>
              {/* Hamburger mobil */}
              <button
                onClick={() => setMenuOpen(true)}
                aria-label="Deschide meniul de navigare"
                aria-expanded={menuOpen}
                className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
              >
                <Menu className="w-6 h-6 text-brand-dark-900" />
              </button>
            </div>
          </div>
        </Container>
      </header>

      {menuOpen && <MobileMenu onClose={() => setMenuOpen(false)} />}
    </>
  );
}

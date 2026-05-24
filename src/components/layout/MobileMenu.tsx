"use client";

import { useEffect } from "react";
import Link from "next/link";
import { X, Phone } from "lucide-react";
import Button from "@/components/ui/Button";

const navLinks = [
  { href: "/",            label: "Acasă" },
  { href: "/cumparare",   label: "Cumpărare" },
  { href: "/vanzare",     label: "Vânzare" },
  { href: "/inchiriere",  label: "Închiriere" },
  { href: "/administrare",label: "Administrare" },
  { href: "/proprietati", label: "Proprietăți" },
  { href: "/despre-noi",  label: "Despre noi" },
  { href: "/blog",        label: "Blog" },
  { href: "/contact",     label: "Contact" },
];

interface MobileMenuProps {
  onClose: () => void;
}

export default function MobileMenu({ onClose }: MobileMenuProps) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
        aria-hidden="true"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Meniu navigare"
        className="fixed top-0 right-0 bottom-0 z-50 w-80 bg-white shadow-2xl flex flex-col"
      >
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <span className="font-serif text-xl font-bold text-brand-purple-800">
            GFS Estate
          </span>
          <button
            onClick={onClose}
            aria-label="Închide meniul"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
          >
            <X className="w-6 h-6 text-brand-dark-900" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-4" aria-label="Navigare mobilă">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className="block px-6 py-3.5 text-base font-medium text-brand-dark-900 hover:bg-brand-purple-50 hover:text-brand-purple-800 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="p-5 border-t border-gray-100 flex flex-col gap-3">
          <a
            href="tel:0770742476"
            className="flex items-center gap-2 text-brand-dark-800 font-medium hover:text-brand-purple-800 transition-colors"
          >
            <Phone className="w-5 h-5" />
            0770 742 476
          </a>
          <Button
            variant="primary"
            fullWidth
            onClick={onClose}
            aria-label="Solicită consultanță gratuită"
          >
            Consultanță gratuită
          </Button>
        </div>
      </div>
    </>
  );
}

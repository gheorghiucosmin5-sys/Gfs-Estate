"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "40770742476";
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Bună ziua! Sunt interesat de serviciile GFS Estate."
);

export default function WhatsAppFloat() {
  const pathname = usePathname();
  // Pe paginile individuale de proprietate, bara mobilă sticky are deja WhatsApp
  const isPropertyDetail = /^\/proprietati\/[^/]+/.test(pathname);

  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactează-ne pe WhatsApp"
      className={`
        fixed bottom-6 right-6 z-50
        items-center justify-center
        w-14 h-14 rounded-full
        bg-[#25D366] text-white shadow-lg
        hover:bg-[#20bd5a] hover:scale-110
        transition-all duration-200
        focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366] focus-visible:ring-offset-2
        ${isPropertyDetail ? "hidden lg:flex" : "flex"}
      `}
    >
      <MessageCircle className="w-7 h-7" fill="currentColor" />
    </a>
  );
}

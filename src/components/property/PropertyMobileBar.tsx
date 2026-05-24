"use client";

import { Phone, MessageCircle } from "lucide-react";

interface PropertyMobileBarProps {
  title: string;
  price: string;
}

export default function PropertyMobileBar({ title, price }: PropertyMobileBarProps) {
  const whatsappMsg = encodeURIComponent(`Bună ziua, sunt interesat de: ${title}`);

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-white border-t border-gray-200 shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
      <div className="flex items-center gap-3 px-4 py-3">
        <div className="flex-1 min-w-0">
          <p className="text-xs text-gray-500 truncate">{title}</p>
          <p className="font-bold text-brand-purple-800 text-sm leading-tight">{price}</p>
        </div>
        <a
          href="tel:0770742476"
          className="flex items-center justify-center gap-1.5 px-4 min-h-[44px] bg-brand-purple-800 text-white text-sm font-semibold rounded-lg hover:bg-brand-purple-700 transition-colors shrink-0"
          aria-label="Sunați la 0770 742 476"
        >
          <Phone className="w-4 h-4" aria-hidden="true" />
          Sună
        </a>
        <a
          href={`https://wa.me/40770742476?text=${whatsappMsg}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 px-4 min-h-[44px] bg-[#25D366] text-white text-sm font-semibold rounded-lg hover:bg-[#20bd5a] transition-colors shrink-0"
          aria-label="Contactați pe WhatsApp"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}

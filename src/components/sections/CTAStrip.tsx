import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { Phone, MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "40770742476";
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Bună ziua! Aș dori o consultanță gratuită din partea GFS Estate."
);

export default function CTAStrip() {
  return (
    <section
      className="relative py-20 overflow-hidden"
      aria-labelledby="cta-heading"
      style={{
        background:
          "linear-gradient(135deg, #1A0A2E 0%, #3B0764 50%, #2D1B55 100%)",
      }}
    >
      {/* Pattern subtil */}
      <div
        className="absolute inset-0 opacity-5"
        aria-hidden="true"
        style={{
          backgroundImage:
            "radial-gradient(circle at 25% 25%, #D4A843 0%, transparent 50%), radial-gradient(circle at 75% 75%, #9333EA 0%, transparent 50%)",
        }}
      />

      <Container className="relative z-10 text-center">
        <h2
          id="cta-heading"
          className="font-serif text-3xl md:text-4xl font-bold text-white mb-4"
        >
          Gata să faceți următorul pas?
        </h2>
        <p className="text-lg text-brand-purple-200 max-w-2xl mx-auto mb-10">
          Consultanță gratuită, fără angajamente. Un agent GFS Estate vă contactează
          în maximum 2 ore.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            variant="primary"
            size="lg"
            aria-label="Solicită consultanță gratuită"
            className="bg-brand-gold-500 hover:bg-brand-gold-600 text-brand-dark-900 focus-visible:ring-brand-gold-500"
          >
            Solicită consultanță gratuită
          </Button>

          <div className="flex items-center gap-2 text-brand-purple-200">
            <span className="hidden sm:block w-px h-6 bg-brand-purple-600" aria-hidden="true" />
            <span className="text-sm">sau sunați direct:</span>
            <a
              href="tel:0770742476"
              aria-label="Sună la 0770 742 476"
              className="flex items-center gap-1.5 font-semibold text-white hover:text-brand-gold-400 transition-colors"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              0770 742 476
            </a>
          </div>
        </div>

        <div className="mt-6">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contactează-ne pe WhatsApp"
            className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            <MessageCircle className="w-5 h-5" fill="currentColor" aria-hidden="true" />
            Scrie-ne pe WhatsApp
          </a>
        </div>
      </Container>
    </section>
  );
}

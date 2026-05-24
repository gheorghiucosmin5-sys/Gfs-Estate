import { testimonials } from "@/data/testimonials";
import { Star, ExternalLink } from "lucide-react";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} stele din 5`}>
      {Array.from({ length: rating }).map((_, i) => (
        <Star
          key={i}
          className="w-4 h-4 fill-brand-gold-500 text-brand-gold-500"
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <div>
      <div className="text-center mb-12">
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-brand-dark-900 mb-4">
          Ce spun clienții noștri
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Peste 500 de familii și investitori au ales GFS Estate. Iată câteva din
          experiențele lor.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {testimonials.map((t) => (
          <blockquote
            key={t.author}
            className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 flex flex-col gap-4"
          >
            <StarRating rating={t.rating} />
            <p className="text-gray-700 leading-relaxed text-sm flex-1">
              &ldquo;{t.text}&rdquo;
            </p>
            <footer className="border-t border-gray-100 pt-4">
              <cite className="not-italic">
                <span className="font-semibold text-brand-dark-900 block">{t.author}</span>
                <span className="text-xs text-gray-500">{t.role}</span>
              </cite>
            </footer>
          </blockquote>
        ))}
      </div>

      <div className="text-center">
        <a
          href="https://g.page/r/gfsestate/review"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-brand-purple-700 font-semibold hover:text-brand-purple-900 transition-colors"
          aria-label="Citește toate recenziile pe Google (se deschide în tab nou)"
        >
          Citește toate recenziile pe Google
          <ExternalLink className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

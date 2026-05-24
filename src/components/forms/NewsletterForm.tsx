"use client";

import { useState } from "react";
import { z } from "zod";
import { CheckCircle } from "lucide-react";

const emailSchema = z.string().email("Adresă de email invalidă");

export default function NewsletterForm({ className = "" }: { className?: string }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const result = emailSchema.safeParse(email);
    if (!result.success) {
      setError(result.error.issues[0].message);
      return;
    }

    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    console.log("[newsletter] Abonare:", email);
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className={`flex items-center gap-3 ${className}`}>
        <CheckCircle className="w-6 h-6 text-emerald-400 shrink-0" aria-hidden="true" />
        <p className="text-white font-medium">
          Vă mulțumim! Veți primi noutățile noastre pe email.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={className}>
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <label htmlFor="newsletter-email" className="sr-only">
            Adresa de email
          </label>
          <input
            id="newsletter-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="adresa@email.com"
            required
            aria-describedby={error ? "newsletter-error" : undefined}
            aria-invalid={error ? "true" : undefined}
            className="w-full px-4 py-3 rounded-lg text-brand-dark-900 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-gold-400"
          />
          {error && (
            <p id="newsletter-error" className="mt-1.5 text-xs text-red-300" role="alert">
              {error}
            </p>
          )}
        </div>
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-3 bg-brand-gold-500 hover:bg-brand-gold-600 text-brand-dark-900 font-semibold rounded-lg text-sm transition-colors disabled:opacity-60 shrink-0"
        >
          {loading ? "Se trimite..." : "Abonează-te"}
        </button>
      </div>
      <p className="mt-2 text-xs text-brand-purple-300">
        Fără spam. Poți să te dezabonezi oricând.
      </p>
    </form>
  );
}

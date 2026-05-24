"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { CheckCircle } from "lucide-react";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";

const schema = z.object({
  subiect: z.string().min(1, "Selectați subiectul mesajului"),
  nume: z.string().min(2, "Numele trebuie să conțină cel puțin 2 caractere"),
  telefon: z
    .string()
    .regex(/^(\+40|0)(7\d{8}|[2-9]\d{7,8})$/, "Număr invalid — ex: 0712 345 678"),
  email: z.string().email("Adresă de email invalidă"),
  mesaj: z
    .string()
    .min(10, "Mesajul trebuie să conțină cel puțin 10 caractere"),
  _honey: z.string().max(0, ""),
});

type FormData = z.infer<typeof schema>;

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { _honey: "" },
  });

  const onSubmit = async (data: FormData) => {
    if (data._honey) return;
    setServerError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const json = await res.json().catch(() => ({}));
        throw new Error(
          json.message ?? "A apărut o eroare. Vă rugăm să încercați din nou."
        );
      }

      setSubmitted(true);
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Eroare necunoscută.");
    }
  };

  if (submitted) {
    return (
      <div className="text-center py-12">
        <CheckCircle className="w-14 h-14 text-emerald-500 mx-auto mb-4" aria-hidden="true" />
        <h3 className="font-serif text-2xl font-bold text-brand-dark-900 mb-2">
          Mesaj trimis cu succes!
        </h3>
        <p className="text-gray-500 max-w-sm mx-auto">
          Un agent GFS Estate vă contactează în maximum 2 ore în ziua lucrătoare.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {/* Honeypot anti-spam */}
      <input
        {...register("_honey")}
        type="text"
        tabIndex={-1}
        aria-hidden="true"
        autoComplete="off"
        className="sr-only"
      />

      <Select
        label="Subiect"
        required
        error={errors.subiect?.message}
        placeholder="Selectați subiectul..."
        options={[
          { value: "Cumpărare proprietate", label: "Cumpărare proprietate" },
          { value: "Vânzare proprietate", label: "Vânzare proprietate" },
          { value: "Închiriere proprietate", label: "Închiriere proprietate" },
          { value: "Administrare proprietate", label: "Administrare proprietate" },
          { value: "Altele", label: "Altele / Informații generale" },
        ]}
        {...register("subiect")}
      />

      <Input
        label="Nume și prenume"
        required
        placeholder="Ion Popescu"
        error={errors.nume?.message}
        {...register("nume")}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Telefon"
          type="tel"
          required
          placeholder="0712 345 678"
          hint="Format: 07XX XXX XXX sau +40 7XX"
          error={errors.telefon?.message}
          {...register("telefon")}
        />
        <Input
          label="Email"
          type="email"
          required
          placeholder="ion@email.com"
          error={errors.email?.message}
          {...register("email")}
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="mesaj-contact" className="text-sm font-medium text-brand-dark-800">
          Mesaj <span className="text-red-500 ml-1" aria-hidden="true">*</span>
        </label>
        <textarea
          id="mesaj-contact"
          rows={5}
          placeholder="Descrieți pe scurt cum vă putem ajuta..."
          className={`w-full px-4 py-3 rounded-lg border text-brand-dark-900 text-base placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-purple-600 focus:border-transparent resize-none transition-colors ${
            errors.mesaj ? "border-red-400 bg-red-50" : "border-gray-300 hover:border-brand-purple-400"
          }`}
          aria-invalid={errors.mesaj ? "true" : undefined}
          aria-describedby={errors.mesaj ? "mesaj-error" : undefined}
          {...register("mesaj")}
        />
        {errors.mesaj && (
          <p id="mesaj-error" className="text-xs text-red-600" role="alert">
            {errors.mesaj.message}
          </p>
        )}
      </div>

      {serverError && (
        <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700" role="alert">
          {serverError}
        </div>
      )}

      <Button type="submit" fullWidth size="lg" disabled={isSubmitting}>
        {isSubmitting ? "Se trimite..." : "Trimite mesajul"}
      </Button>

      <p className="text-xs text-gray-400 text-center leading-relaxed">
        Prin trimitere confirmați că ați citit{" "}
        <a
          href="/politica-confidentialitate"
          className="underline hover:text-brand-purple-700"
        >
          Politica de confidențialitate
        </a>
        . Răspundem în maxim 2 ore în zilele lucrătoare.
      </p>
    </form>
  );
}

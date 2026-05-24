"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { CheckCircle } from "lucide-react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

const schema = z.object({
  nume: z.string().min(2, "Numele trebuie să conțină cel puțin 2 caractere"),
  telefon: z
    .string()
    .regex(
      /^(\+40|0)(7\d{8}|[2-9]\d{7,8})$/,
      "Număr invalid — ex: 0712 345 678 sau +40712345678"
    ),
  email: z.string().email("Adresă de email invalidă"),
  data: z.string().optional(),
  mesaj: z.string().optional(),
  _honey: z.string().max(0, ""),
});

type FormData = z.infer<typeof schema>;

export default function ViewingBookingForm({
  propertyTitle,
}: {
  propertyTitle: string;
}) {
  const [submitted, setSubmitted] = useState(false);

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
    await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        subiect: "Vizionare proprietate",
        mesaj: `Vizionare: ${propertyTitle}. Data preferată: ${data.data ?? "la înțelegere"}. ${data.mesaj ?? ""}`.trim(),
        ...data,
      }),
    }).catch(() => {});
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="text-center py-6">
        <CheckCircle
          className="w-11 h-11 text-emerald-500 mx-auto mb-3"
          aria-hidden="true"
        />
        <p className="font-semibold text-brand-dark-900 mb-1">
          Cerere trimisă cu succes!
        </p>
        <p className="text-gray-500 text-sm">
          Un agent GFS Estate vă contactează în maxim 2 ore pentru confirmare.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-3">
      {/* Honeypot anti-spam */}
      <input
        {...register("_honey")}
        type="text"
        tabIndex={-1}
        aria-hidden="true"
        autoComplete="off"
        className="sr-only"
      />

      <Input
        label="Nume și prenume"
        required
        placeholder="Ion Popescu"
        error={errors.nume?.message}
        {...register("nume")}
      />
      <Input
        label="Telefon"
        type="tel"
        required
        placeholder="0712 345 678"
        hint="Format: 07XX XXX XXX sau +40 7XX XXX XXX"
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
      <Input
        label="Dată preferată vizionare"
        type="date"
        error={errors.data?.message}
        {...register("data")}
      />

      <div className="flex flex-col gap-1">
        <label
          htmlFor="mesaj-vizionare"
          className="text-sm font-medium text-brand-dark-800"
        >
          Mesaj (opțional)
        </label>
        <textarea
          id="mesaj-vizionare"
          rows={3}
          placeholder="Orice detalii suplimentare..."
          className="w-full px-4 py-3 rounded-lg border border-gray-300 text-brand-dark-900 text-base placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-purple-600 focus:border-transparent resize-none"
          {...register("mesaj")}
        />
      </div>

      <Button type="submit" fullWidth disabled={isSubmitting}>
        {isSubmitting ? "Se trimite..." : "Programează vizionarea"}
      </Button>

      <p className="text-xs text-gray-400 text-center leading-relaxed">
        Prin trimitere, confirmați că ați citit{" "}
        <a
          href="/politica-confidentialitate"
          className="underline hover:text-brand-purple-700"
        >
          Politica de confidențialitate
        </a>
        .
      </p>
    </form>
  );
}

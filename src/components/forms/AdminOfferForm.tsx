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
  nrProprietati: z.string().min(1, "Selectați numărul de proprietăți"),
  cartier: z.string().min(2, "Introduceți cartierul sau adresa"),
  tipProprietate: z.string().min(1, "Selectați tipul proprietății"),
  situatie: z.string().min(1, "Selectați situația curentă"),
  nume: z.string().min(2, "Numele trebuie să conțină cel puțin 2 caractere"),
  telefon: z
    .string()
    .regex(/^(\+40|0)(7\d{8}|[2-9]\d{7,8})$/, "Număr invalid — ex: 0712 345 678"),
  email: z.string().email("Adresă de email invalidă"),
  mesaj: z.string().optional(),
  _honey: z.string().max(0, ""),
});

type FormData = z.infer<typeof schema>;

export default function AdminOfferForm() {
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
    await new Promise((r) => setTimeout(r, 900));
    console.log("Cerere ofertă administrare:", data);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="text-center py-8">
        <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto mb-3" aria-hidden="true" />
        <p className="font-semibold text-brand-dark-900 text-lg mb-2">Cerere trimisă!</p>
        <p className="text-gray-500">
          Un specialist GFS Estate vă contactează în maxim 24 de ore cu oferta personalizată.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <input
        {...register("_honey")}
        type="text"
        tabIndex={-1}
        aria-hidden="true"
        autoComplete="off"
        className="sr-only"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Select
          label="Număr proprietăți"
          required
          error={errors.nrProprietati?.message}
          placeholder="Selectați..."
          options={[
            { value: "1", label: "1 proprietate" },
            { value: "2", label: "2 proprietăți" },
            { value: "3-5", label: "3–5 proprietăți" },
            { value: "6+", label: "6+ proprietăți" },
          ]}
          {...register("nrProprietati")}
        />
        <Select
          label="Tip proprietate"
          required
          error={errors.tipProprietate?.message}
          placeholder="Selectați..."
          options={[
            { value: "apartament", label: "Apartament" },
            { value: "casa", label: "Casă / Vilă" },
            { value: "garsoniera", label: "Garsonieră" },
            { value: "spatiu-comercial", label: "Spațiu comercial" },
          ]}
          {...register("tipProprietate")}
        />
      </div>

      <Input
        label="Cartier / Adresă"
        required
        placeholder="ex: Floreasca, Str. Glinka nr. 10"
        error={errors.cartier?.message}
        {...register("cartier")}
      />

      <Select
        label="Situația curentă"
        required
        error={errors.situatie?.message}
        placeholder="Selectați..."
        options={[
          { value: "locat", label: "Proprietatea este deja închiriată" },
          { value: "nelocat", label: "Proprietatea este liberă" },
          { value: "ocupat-proprietar", label: "Ocupată de proprietar, planific să plec" },
        ]}
        {...register("situatie")}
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
          hint="Format: 07XX XXX XXX"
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
        <label htmlFor="mesaj-admin" className="text-sm font-medium text-brand-dark-800">
          Mesaj (opțional)
        </label>
        <textarea
          id="mesaj-admin"
          rows={3}
          placeholder="Orice detalii relevante..."
          className="w-full px-4 py-3 rounded-lg border border-gray-300 text-brand-dark-900 text-base placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-purple-600 focus:border-transparent resize-none"
          {...register("mesaj")}
        />
      </div>

      <Button type="submit" fullWidth size="lg" disabled={isSubmitting}>
        {isSubmitting ? "Se trimite..." : "Solicită oferta personalizată"}
      </Button>

      <p className="text-xs text-gray-400 text-center">
        Ofertă gratuită, fără angajamente. Prin trimitere confirmați că ați citit{" "}
        <a href="/politica-confidentialitate" className="underline hover:text-brand-purple-700">
          Politica de confidențialitate
        </a>
        .
      </p>
    </form>
  );
}

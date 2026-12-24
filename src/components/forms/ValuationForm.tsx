"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { openWhatsApp } from "@/lib/whatsapp";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";

const schema = z.object({
  tipProprietate: z.string().min(1, "Selectați tipul proprietății"),
  cartier: z.string().min(2, "Introduceți cartierul sau adresa"),
  suprafata: z
    .string()
    .min(1, "Introduceți suprafața")
    .refine((v) => /^\d+$/.test(v.trim()), "Suprafața trebuie să fie un număr întreg")
    .refine((v) => parseInt(v) >= 10 && parseInt(v) <= 2000, "Suprafața: 10–2.000 mp"),
  camere: z.string().min(1, "Selectați numărul de camere"),
  anConstructie: z
    .string()
    .min(1, "Introduceți anul de construcție")
    .refine((v) => /^\d{4}$/.test(v), "An valid (ex: 2010)")
    .refine(
      (v) => parseInt(v) >= 1900 && parseInt(v) <= new Date().getFullYear(),
      "An în afara intervalului valid"
    ),
  stare: z.string().min(1, "Selectați starea proprietății"),
  pretEstimat: z.string().optional(),
  nume: z.string().min(2, "Numele trebuie să conțină cel puțin 2 caractere"),
  telefon: z
    .string()
    .regex(/^(\+40|0)(7\d{8}|[2-9]\d{7,8})$/, "Număr invalid — ex: 0712 345 678"),
  email: z.string().email("Adresă de email invalidă"),
  _honey: z.string().max(0, ""),
});

type FormData = z.infer<typeof schema>;

export default function ValuationForm() {

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { _honey: "" },
  });

  const onSubmit = (data: FormData) => {
    if (data._honey) return;
    openWhatsApp("Cerere de evaluare", data);
  };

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

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Select
          label="Tip proprietate"
          required
          error={errors.tipProprietate?.message}
          placeholder="Selectați..."
          options={[
            { value: "apartament", label: "Apartament" },
            { value: "casa", label: "Casă / Vilă" },
            { value: "garsoniera", label: "Garsonieră" },
            { value: "birou", label: "Birou / Spațiu comercial" },
          ]}
          {...register("tipProprietate")}
        />
        <Select
          label="Număr camere"
          required
          error={errors.camere?.message}
          placeholder="Selectați..."
          options={[
            { value: "1", label: "1 cameră" },
            { value: "2", label: "2 camere" },
            { value: "3", label: "3 camere" },
            { value: "4", label: "4 camere" },
            { value: "5+", label: "5+ camere" },
          ]}
          {...register("camere")}
        />
      </div>

      <Input
        label="Cartier / Adresă"
        required
        placeholder="ex: Floreasca, Str. Glinka nr. 10"
        error={errors.cartier?.message}
        {...register("cartier")}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Suprafață utilă (mp)"
          type="number"
          required
          placeholder="ex: 65"
          error={errors.suprafata?.message}
          {...register("suprafata")}
        />
        <Input
          label="An construcție"
          type="number"
          required
          placeholder="ex: 2015"
          error={errors.anConstructie?.message}
          {...register("anConstructie")}
        />
      </div>

      <Select
        label="Starea proprietății"
        required
        error={errors.stare?.message}
        placeholder="Selectați..."
        options={[
          { value: "mobilat-utilat", label: "Mobilat și utilat" },
          { value: "mobilat", label: "Mobilat (fără utilaje)" },
          { value: "partial-mobilat", label: "Parțial mobilat" },
          { value: "nemobilat", label: "Nemobilat / La gri" },
        ]}
        {...register("stare")}
      />

      <Input
        label="Preț estimat (opțional)"
        placeholder="ex: 150.000 EUR"
        hint="Lăsați gol dacă nu știți — evaluatorul vă va ajuta"
        error={errors.pretEstimat?.message}
        {...register("pretEstimat")}
      />

      <div className="border-t border-gray-200 pt-5">
        <p className="text-sm font-semibold text-brand-dark-800 mb-4">Date de contact</p>
        <div className="space-y-4">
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
        </div>
      </div>

      <Button type="submit" fullWidth size="lg" disabled={isSubmitting}>
        Trimite pe WhatsApp
      </Button>

      <p className="text-xs text-gray-400 text-center leading-relaxed">
        Evaluare gratuită, fără angajamente. Prin trimitere confirmați că ați citit{" "}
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

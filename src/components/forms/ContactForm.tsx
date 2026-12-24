"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { openWhatsApp } from "@/lib/whatsapp";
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
    openWhatsApp("Mesaj de pe site", data);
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

      <Button type="submit" fullWidth size="lg" disabled={isSubmitting}>
        Trimite pe WhatsApp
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

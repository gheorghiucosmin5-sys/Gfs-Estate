import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  tipProprietate: z.string().min(1, "Tip proprietate obligatoriu"),
  cartier: z.string().min(2, "Cartier / adresă obligatorie"),
  suprafata: z
    .string()
    .min(1, "Suprafața este obligatorie")
    .refine((v) => /^\d+$/.test(v.trim()), "Suprafața trebuie să fie un număr")
    .refine((v) => parseInt(v) >= 10 && parseInt(v) <= 2000, "Suprafața: 10–2.000 mp"),
  camere: z.string().min(1, "Număr camere obligatoriu"),
  anConstructie: z
    .string()
    .min(1, "Anul de construcție este obligatoriu")
    .refine((v) => /^\d{4}$/.test(v), "An valid (ex: 2010)")
    .refine(
      (v) => parseInt(v) >= 1900 && parseInt(v) <= new Date().getFullYear(),
      "An în afara intervalului valid"
    ),
  stare: z.string().min(1, "Stare obligatorie"),
  pretEstimat: z.string().optional(),
  nume: z.string().min(2, "Numele este prea scurt"),
  telefon: z
    .string()
    .regex(/^(\+40|0)(7\d{8}|[2-9]\d{7,8})$/, "Număr de telefon invalid"),
  email: z.string().email("Adresă de email invalidă"),
  _honey: z.string().max(0).optional(),
});

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);

  if (!body) {
    return NextResponse.json(
      { success: false, message: "Date invalide." },
      { status: 400 }
    );
  }

  if (body._honey) {
    return NextResponse.json({ success: true });
  }

  const result = schema.safeParse(body);

  if (!result.success) {
    return NextResponse.json(
      { success: false, errors: result.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  // TODO: Integrare email (Resend / SendGrid / nodemailer)
  // await sendEmail({ to: "evaluari@gfsestate.ro", ...result.data });
  console.log("[API /valuation] Cerere evaluare:", result.data);

  return NextResponse.json({
    success: true,
    message:
      "Cererea de evaluare a fost primită. Un agent vă contactează în maximum 2 ore pentru a programa vizita.",
  });
}

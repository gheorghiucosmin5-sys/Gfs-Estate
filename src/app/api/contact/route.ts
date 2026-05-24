import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  subiect: z.string().min(1, "Selectați subiectul"),
  nume: z.string().min(2, "Numele este prea scurt"),
  telefon: z
    .string()
    .regex(/^(\+40|0)(7\d{8}|[2-9]\d{7,8})$/, "Număr de telefon invalid"),
  email: z.string().email("Adresă de email invalidă"),
  mesaj: z.string().min(10, "Mesajul trebuie să conțină cel puțin 10 caractere"),
  _honey: z.string().max(0).optional(),
  proprietate: z.string().optional(),
  data: z.string().optional(),
});

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);

  if (!body) {
    return NextResponse.json(
      { success: false, message: "Date invalide." },
      { status: 400 }
    );
  }

  // Honeypot — răspuns silenţios pentru boţi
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
  // await sendEmail({ to: "gfsesatate2@gmail.com", ...result.data });
  console.log("[API /contact] Cerere nouă:", result.data);

  return NextResponse.json({
    success: true,
    message: "Mesajul a fost primit. Un agent vă contactează în maximum 2 ore.",
  });
}

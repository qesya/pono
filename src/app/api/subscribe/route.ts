import { z } from "zod";
import { sql } from "@vercel/postgres";

/* ─── Schema validazione lato server ────────────────────────────────── */

const subscribeSchema = z.object({
  name: z.string().optional(),
  email: z
    .string()
    .min(1, "Email obbligatoria")
    .email("Email non valida")
    .max(254),
  category: z.enum(["business_owner", "restaurant_operator", "certifier"]),
  privacy: z.literal(true),
});

/* ─── POST /api/subscribe ────────────────────────────────────────────── */

export async function POST(request: Request) {
  // Previeni Content-Type inattesi
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return Response.json(
      { message: "Content-Type non supportato." },
      { status: 415 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ message: "Richiesta non valida." }, { status: 400 });
  }

  // Validazione Zod
  const parsed = subscribeSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      {
        message: "Dati non validi.",
        errors: parsed.error.flatten().fieldErrors,
      },
      { status: 422 }
    );
  }

  const { name, email, category } = parsed.data;

  try {
    // Upsert: se l'email esiste già restituisce 409 invece di errore DB
    const result = await sql`
      INSERT INTO subscribers (email, category, name)
      VALUES (${email}, ${category}, ${name ?? null})
      ON CONFLICT (email) DO NOTHING
      RETURNING id;
    `;

    if (result.rowCount === 0) {
      // Email già presente
      return Response.json(
        { message: "Sei già in lista!" },
        { status: 409 }
      );
    }

    return Response.json({ message: "Iscrizione completata." }, { status: 201 });
  } catch (err) {
    // Log solo lato server — non esporre dettagli al client
    console.error("[/api/subscribe] DB error:", err);
    return Response.json(
      { message: "Errore interno. Riprova tra qualche minuto." },
      { status: 500 }
    );
  }
}

/* ─── Blocca tutti gli altri metodi HTTP ─────────────────────────────── */

export async function GET() {
  return Response.json({ message: "Method Not Allowed" }, { status: 405 });
}

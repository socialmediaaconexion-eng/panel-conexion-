import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse, after } from "next/server";
import type { NextRequest } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { enviarRespuestaPrivada, responderComentario, reglaQueDispara, type ReglaIg } from "@/lib/instagram";

/**
 * Webhook de Instagram de Conexión: "comentó la palabra clave -> le mandamos un DM".
 * Reemplaza a ManyChat (USD 15/mes). Meta avisa aquí cada comentario nuevo de la cuenta;
 * se busca su automatización (ig_automatizaciones) y, si el comentario trae una palabra
 * clave de alguna regla (sin tildes ni mayúsculas), se manda el DM de esa regla y, si la
 * regla lo pide, una respuesta pública corta.
 *
 * Meta exige responder rápido: todo lo que va a la red (Supabase, Graph API) corre en
 * after(), sin bloquear el 200.
 */
export const runtime = "nodejs";

function firmaValida(cuerpoCrudo: string, firmaRecibida: string | null, secreto: string): boolean {
  if (!firmaRecibida) return false;
  const esperada = "sha256=" + createHmac("sha256", secreto).update(cuerpoCrudo, "utf8").digest("hex");
  const a = Buffer.from(firmaRecibida);
  const b = Buffer.from(esperada);
  return a.length === b.length && timingSafeEqual(a, b);
}

// Verificación que Meta hace una vez al registrar el webhook (Webhooks -> Instagram -> Verificar y guardar).
export async function GET(req: NextRequest) {
  const p = req.nextUrl.searchParams;
  const esperado = process.env.INSTAGRAM_WEBHOOK_VERIFY_TOKEN;
  if (p.get("hub.mode") === "subscribe" && esperado && p.get("hub.verify_token") === esperado && p.get("hub.challenge")) {
    return new NextResponse(p.get("hub.challenge"), { status: 200 });
  }
  return NextResponse.json({ error: "Verificación fallida" }, { status: 403 });
}

interface CambioComentario {
  field?: string;
  value?: { id?: string; text?: string; from?: { id?: string; username?: string }; media?: { id?: string } };
}
interface EntradaWebhook {
  id?: string; // Instagram Business Account ID de quien recibió el comentario
  changes?: CambioComentario[];
}

export async function POST(req: NextRequest) {
  const cuerpoCrudo = await req.text();

  // Sin secreto no se procesa nada: así nadie puede disparar DMs falsos.
  const secreto = process.env.INSTAGRAM_APP_SECRET?.trim();
  if (!secreto) {
    console.error("[webhook/instagram] falta INSTAGRAM_APP_SECRET: evento ignorado");
    return NextResponse.json({ error: "Webhook sin configurar" }, { status: 503 });
  }
  if (!firmaValida(cuerpoCrudo, req.headers.get("x-hub-signature-256"), secreto)) {
    console.error("[webhook/instagram] firma_invalida");
    return NextResponse.json({ error: "Firma inválida" }, { status: 401 });
  }

  let body: { entry?: EntradaWebhook[] };
  try {
    body = JSON.parse(cuerpoCrudo);
  } catch {
    return NextResponse.json({ ok: true });
  }

  after(async () => {
    const admin = createAdminClient();
    for (const entrada of body.entry ?? []) {
      const igBusinessId = entrada.id;
      if (!igBusinessId) continue;
      for (const cambio of entrada.changes ?? []) {
        if (cambio.field !== "comments") continue;
        const commentId = cambio.value?.id;
        const texto = cambio.value?.text ?? "";
        if (!commentId) continue;
        // Nunca responderle a la propia cuenta (sus respuestas también llegan como comentarios).
        if (cambio.value?.from?.id === igBusinessId) continue;

        const { data: config } = await admin
          .from("ig_automatizaciones")
          .select("page_id, access_token, reglas")
          .eq("ig_business_id", igBusinessId)
          .eq("activo", true)
          .maybeSingle<{ page_id: string; access_token: string; reglas: ReglaIg[] | null }>();
        if (!config) continue;

        const regla = reglaQueDispara(texto, config.reglas ?? []);
        if (!regla) continue;

        // Idempotencia: si Meta reenvía el evento, el insert choca con la llave y se corta aquí.
        const { error: repetido } = await admin
          .from("ig_eventos_procesados")
          .insert({ comment_id: commentId, ig_business_id: igBusinessId, regla: regla.palabras[0] ?? null });
        if (repetido) continue;

        const dm = await enviarRespuestaPrivada(config.page_id, commentId, regla.mensaje, config.access_token);
        if (dm.ok && regla.respuesta_publica) await responderComentario(commentId, regla.respuesta_publica, config.access_token);
        await admin
          .from("ig_eventos_procesados")
          .update({ resultado: dm.ok ? "dm_enviado" : `error: ${dm.error}` })
          .eq("comment_id", commentId);
        if (!dm.ok) console.error("[webhook/instagram] dm_no_enviado", { igBusinessId, error: dm.error });
      }
    }
  });

  return NextResponse.json({ ok: true });
}

import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import { correoConfigurado, enviarEmail } from "@/lib/notificaciones";
import { registrarEventoCurso } from "@/lib/workshop-acceso";
import { siteUrl } from "@/lib/workshop";

// Registro a la clase de 11 minutos de LLAMAH: guarda el correo con su origen (UTMs), envía la clase y permite salirse.
// Vive en lista_espera con curso_slug "llamah-clase"; created_at es la fecha de la autorización y avisado_at, la del envío.
export const LISTA = "llamah-clase";
export type EstadoRegistro = { ok?: boolean; nuevo?: boolean; error?: string } | null;

const dev = process.env.NODE_ENV !== "production";
export const videoClase = () => process.env.LLAMAH_CLASE_VIDEO?.trim() || "";
// La página solo existe para el público cuando Fer abre el lanzamiento.
export const registroVisible = () => dev || process.env.LLAMAH_REGISTRO === "abierto";
// Y solo recibe correos si de verdad puede cumplir: hay clase y hay cómo enviarla.
export const registroAbierto = () => registroVisible() && Boolean(videoClase()) && correoConfigurado();

const ID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
export const idValido = (id: unknown): id is string => typeof id === "string" && ID.test(id);

type Fila = { id: string; nombre: string | null; email: string; avisado_at: string | null; utm_source: string | null; utm_medium: string | null; utm_campaign: string | null; utm_content: string | null };
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

// El enlace conserva de qué video llegó la persona: la clase y la compra quedan unidas a ese origen.
export function urlClase(f: Pick<Fila, "utm_source" | "utm_medium" | "utm_campaign" | "utm_content">) {
  const q = new URLSearchParams();
  for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_content"] as const) if (f[k]) q.set(k, f[k]!);
  return `${siteUrl()}/llamah/clase${q.size ? `?${q}` : ""}`;
}

export function correoClase(f: Fila) {
  const url = urlClase(f), baja = `${siteUrl()}/llamah/baja?r=${f.id}`;
  const nombre = f.nombre?.trim().split(/\s+/)[0];
  const html = `<!doctype html><html lang="es"><body style="margin:0;background:#0b0706;padding:28px 16px;font-family:Georgia,serif">
<div style="max-width:520px;margin:0 auto;background:#17100c;border:1px solid #35241a;border-radius:12px;padding:32px 26px;color:#f3e7d3;font-size:17px;line-height:1.6">
<p style="margin:0 0 22px;font-size:26px;letter-spacing:6px;color:#f6cf7d">LLAMAH</p>
<p style="margin:0 0 16px">Hola${nombre ? ` ${esc(nombre)}` : ""}:</p>
<p style="margin:0 0 16px">Aquí está tu clase. Son 11 minutos para ver cómo usar Claude y crear algo tuyo, con tus palabras y sin programar.</p>
<p style="margin:26px 0;text-align:center"><a href="${esc(url)}" style="display:inline-block;background:#ff8a2b;color:#1a0d06;text-decoration:none;font-weight:bold;padding:16px 30px;border-radius:999px;font-family:Arial,sans-serif">Ver la clase</a></p>
<p style="margin:0 0 16px">Busca un rato tranquilo y ten a la mano esa idea que no te suelta.</p>
<p style="margin:0">Claude es la fragua. La chispa eres tú.<br>Fernanda Conde</p></div>
<p style="max-width:520px;margin:18px auto 0;text-align:center;color:#a08d78;font:13px/1.6 Arial,sans-serif">Recibes este correo porque te registraste a la clase en conexionteam.app.<br><a href="${esc(baja)}" style="color:#c2ae95">No quiero recibir más correos</a></p></body></html>`;
  return { asunto: "Tu clase de 11 minutos", html, cabeceras: { "List-Unsubscribe": `<${siteUrl()}/api/llamah/baja?r=${f.id}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" } };
}

export async function registrarAClase(f: FormData): Promise<EstadoRegistro> {
  const t = (k: string, n = 200) => String(f.get(k) ?? "").trim().slice(0, n);
  if (t("empresa_web")) return { ok: true }; // trampa para bots
  const email = t("email", 160).toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return { error: "Ese correo no parece válido. Revísalo." };
  if (f.get("acepto") !== "on") return { error: "Marca la casilla para poder enviarte la clase." };
  if (!registroAbierto()) return { error: "El registro todavía no está abierto. Vuelve pronto." };

  const admin = createAdminClient();
  const CAMPOS = "id, nombre, email, avisado_at, utm_source, utm_medium, utm_campaign, utm_content";
  const rastreo = {
    sesion: t("sesion", 64) || null, utm_source: t("utm_source") || null, utm_medium: t("utm_medium") || null,
    utm_campaign: t("utm_campaign") || null, utm_content: t("utm_content") || null,
  };
  const buscar = async () => (await admin.from("lista_espera").select(CAMPOS).eq("curso_slug", LISTA).eq("email", email).maybeSingle()).data as Fila | null;
  let fila = await buscar(), nuevo = false;
  if (!fila) {
    const { data, error } = await admin.from("lista_espera").insert({ curso_slug: LISTA, nombre: t("nombre", 120) || null, email, ...rastreo }).select(CAMPOS).single();
    fila = (data as Fila | null) ?? (error ? await buscar() : null); // dos envíos a la vez: gana el primero
    if (!fila) return { error: "No pudimos guardar tu correo. Intenta de nuevo en un momento." };
    nuevo = Boolean(data);
    if (nuevo) await registrarEventoCurso("espera", rastreo, admin, "machine-content");
  }
  // Quien ya estaba puede pedirla otra vez, pero no más de una vez cada 10 minutos.
  if (fila.avisado_at && Date.now() - new Date(fila.avisado_at).getTime() < 600_000) return { ok: true };
  const c = correoClase(fila);
  const r = await enviarEmail(fila.email, c.asunto, c.html, undefined, c.cabeceras).catch(() => ({ estado: "error" as const }));
  if (r.estado !== "enviado") return { error: "Guardamos tu correo, pero no pudimos enviarte la clase. Intenta de nuevo en un momento." };
  await admin.from("lista_espera").update({ avisado_at: new Date().toISOString() }).eq("id", fila.id);
  return { ok: true, nuevo };
}

// Salirse borra el registro: no queda nada a donde volver a escribir.
export async function darDeBaja(id: unknown) {
  if (!idValido(id)) return false;
  const { error } = await createAdminClient().from("lista_espera").delete().eq("curso_slug", LISTA).eq("id", id);
  return !error;
}

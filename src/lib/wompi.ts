import { createHash, timingSafeEqual } from "node:crypto";

// Wompi (Colombia): segunda forma de pago de Conexión, en pesos (tarjeta, PSE, Nequi…). Wompi solo cobra en COP.
// Web Checkout por redirección con firma de integridad hecha en el servidor; el estado llega por /api/webhooks/wompi.
// Docs: docs.wompi.co/docs/colombia/widget-checkout-web y /eventos. La llave PRIVADA no se usa: no hace falta cargarla.
// Las llaves son de la cuenta de Conexión (nunca la de un cliente). Sin las 3, la opción no aparece en ninguna parte.
export const rutaPagoWompi = (cobroId: string) => `/pago/${cobroId}`; // link que se le envía al cliente

type Env = Record<string, string | undefined>;

export function llavesWompi(env: Env = process.env) {
  // trim: un espacio o salto de línea al pegar en Vercel rompe la firma.
  return {
    publica: (env.WOMPI_PUBLIC_KEY ?? "").trim(),
    integridad: (env.WOMPI_INTEGRITY_SECRET ?? "").trim(),
    eventos: (env.WOMPI_EVENTS_SECRET ?? "").trim(),
  };
}

export function wompiConfigurado(env: Env = process.env) {
  const l = llavesWompi(env);
  return Boolean(l.publica && l.integridad && l.eventos);
}

/** SHA256 de referencia + centavos + moneda + secreto de integridad, sin separadores. */
export function firmaIntegridad(referencia: string, centavos: number, secreto: string) {
  return createHash("sha256").update(`${referencia}${centavos}COP${secreto}`).digest("hex");
}

/** La referencia lleva el id completo del cobro (así el aviso lo encuentra sin columnas nuevas) y un sufijo por intento. */
export const referenciaCobro = (cobroId: string, intento = Date.now()) => `CXP-${cobroId}-${intento.toString(36)}`;
export function cobroDeReferencia(referencia: string | undefined) {
  return /^CXP-([0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12})-[0-9a-z]+$/i.exec(referencia ?? "")?.[1] ?? null;
}

export function urlWompi(p: { cobroId: string; montoCop: number; sitio: string; email?: string | null; nombre?: string | null; volver?: string }, env: Env = process.env) {
  const l = llavesWompi(env);
  const centavos = Math.round(p.montoCop * 100);
  const referencia = referenciaCobro(p.cobroId);
  const q = new URLSearchParams({
    "public-key": l.publica,
    currency: "COP",
    "amount-in-cents": String(centavos),
    reference: referencia,
    "signature:integrity": firmaIntegridad(referencia, centavos, l.integridad),
    // Wompi agrega ?id=<transacción> al volver. Los cursos vuelven a su página de gracias; los cobros, a /pago-recibido.
    "redirect-url": p.volver ?? `${p.sitio}/pago-recibido/wompi/${p.cobroId}`,
  });
  if (p.email) q.set("customer-data:email", p.email);
  if (p.nombre) q.set("customer-data:full-name", p.nombre);
  return `https://checkout.wompi.co/p/?${q}`;
}

export interface EventoWompi {
  event?: string;
  data?: { transaction?: { id?: string; status?: string; amount_in_cents?: number; currency?: string; reference?: string } };
  signature?: { properties?: string[]; checksum?: string };
  timestamp?: number;
}

/** SHA256 de los valores de signature.properties (en su orden) + timestamp + secreto de eventos. */
export function avisoValido(e: EventoWompi, secreto: string) {
  const props = e?.signature?.properties;
  const recibido = String(e?.signature?.checksum ?? "").trim().toLowerCase();
  if (!secreto || !recibido || !Array.isArray(props) || !props.length || e.timestamp === undefined) return false;
  const valor = (ruta: string) => {
    let v: unknown = e.data;
    for (const k of String(ruta).split(".")) v = v && typeof v === "object" ? (v as Record<string, unknown>)[k] : undefined;
    return v === undefined || v === null ? "" : String(v);
  };
  const esperado = createHash("sha256").update(props.map(valor).join("") + e.timestamp + secreto).digest("hex");
  const a = Buffer.from(recibido), b = Buffer.from(esperado);
  return a.length === b.length && timingSafeEqual(a, b);
}

/** Estado de Wompi → estado de la tabla cobros. */
export const ESTADO_WOMPI: Record<string, string> = {
  PENDING: "procesando", APPROVED: "pagado", DECLINED: "rechazado", ERROR: "rechazado", VOIDED: "cancelado",
};

/** API pública de Wompi (no usa la llave privada): producción o sandbox según la llave pública. */
export function apiWompi(env: Env = process.env) {
  return llavesWompi(env).publica.startsWith("pub_test_") ? "https://sandbox.wompi.co/v1" : "https://production.wompi.co/v1";
}

/**
 * Estado de una transacción consultado directo a Wompi (por si el aviso del webhook tarda o no llega).
 * Solo devuelve estado si la transacción es de ESE cobro, en COP y por el monto exacto.
 */
export async function estadoTransaccionWompi(txId: string, cobro: { id: string; monto: number | string }, env: Env = process.env): Promise<string | null> {
  if (!/^[0-9a-z-]{6,80}$/i.test(txId) || !llavesWompi(env).publica) return null;
  try {
    const r = await fetch(`${apiWompi(env)}/transactions/${encodeURIComponent(txId)}`, { cache: "no-store" });
    if (!r.ok) return null;
    const tx = ((await r.json()) as { data?: { status?: string; reference?: string; currency?: string; amount_in_cents?: number } }).data;
    if (!tx || cobroDeReferencia(tx.reference) !== cobro.id) return null;
    if (tx.currency !== "COP" || tx.amount_in_cents !== Math.round(Number(cobro.monto) * 100)) return null;
    return ESTADO_WOMPI[tx.status ?? ""] ?? null;
  } catch {
    return null;
  }
}

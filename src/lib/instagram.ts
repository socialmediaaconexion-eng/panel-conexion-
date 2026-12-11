/**
 * Respuesta privada de Instagram: un DM a quien comentó, citando su comentario.
 * Es lo que ManyChat vende como "comentario -> DM", pero por la API de Meta
 * directo, sin mensualidad. Meta permite UN mensaje por comentario, dentro de
 * los 7 días siguientes.
 *
 * Para Instagram se envía por la página de Facebook vinculada:
 *   POST /{page_id}/messages  { recipient: { comment_id }, message: { text } }
 * con el token de esa página (permisos instagram_manage_messages,
 * instagram_manage_comments, pages_manage_metadata).
 * Doc: https://developers.facebook.com/docs/instagram-platform/private-replies/
 */

const GRAPH = "https://graph.facebook.com/v21.0";

export interface RespuestaPrivadaResultado {
  ok: boolean;
  error?: string;
}

async function postGraph(url: string, cuerpo: unknown, accessToken: string): Promise<RespuestaPrivadaResultado> {
  try {
    const res = await fetch(`${url}?access_token=${encodeURIComponent(accessToken)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(cuerpo),
      signal: AbortSignal.timeout(8000),
    });
    const json: unknown = await res.json().catch(() => ({}));
    if (!res.ok) {
      console.error("[instagram] graph_fallo", { url: url.replace(/\d{6,}/g, "…"), status: res.status, json });
      return { ok: false, error: `HTTP ${res.status}` };
    }
    return { ok: true };
  } catch (error) {
    return { ok: false, error: (error as Error).message };
  }
}

/** DM privado a quien comentó. */
export function enviarRespuestaPrivada(pageId: string, commentId: string, mensaje: string, accessToken: string) {
  return postGraph(`${GRAPH}/${pageId}/messages`, { recipient: { comment_id: commentId }, message: { text: mensaje } }, accessToken);
}

/** Respuesta pública corta debajo del comentario (opcional), p. ej. "¡Te lo envié por DM!". */
export function responderComentario(commentId: string, mensaje: string, accessToken: string) {
  return postGraph(`${GRAPH}/${commentId}/replies`, { message: mensaje }, accessToken);
}

/** Minúsculas y sin tildes, para comparar palabras clave ("RAÍZ" = "raiz"). */
export function normalizar(texto: string): string {
  return texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

export interface ReglaIg {
  palabras: string[];
  mensaje: string;
  respuesta_publica?: string;
}

/**
 * La primera regla cuya palabra aparezca en el comentario como palabra
 * completa (así "sesion" no dispara con "sesionista" y "raiz" no dispara con "raizal").
 * Nunca dispara con cualquier comentario: una regla sin palabras se ignora.
 */
export function reglaQueDispara(texto: string, reglas: ReglaIg[]): ReglaIg | null {
  const t = ` ${normalizar(texto).replace(/[^a-z0-9ñ]+/g, " ")} `;
  for (const r of reglas) {
    const palabras = (r.palabras ?? []).map(p => normalizar(p).trim()).filter(Boolean);
    if (!r.mensaje || palabras.length === 0) continue;
    if (palabras.some(p => t.includes(` ${p} `))) return r;
  }
  return null;
}

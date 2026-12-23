// TRM oficial (Superfinanciera, datos.gov.co) para cobrar en pesos los precios en USD. Sin llave.
// Por la tarde ya publican la de mañana: se usa la que está vigente HOY en Colombia.
const URL_TRM = "https://www.datos.gov.co/resource/32sa-8pi3.json?$limit=5&$order=vigenciadesde%20DESC";

export function trmVigente(datos: { valor?: string; vigenciadesde?: string }[], hoy: string): number | null {
  for (const d of datos) {
    const desde = String(d?.vigenciadesde ?? "").slice(0, 10), valor = Number(d?.valor);
    if (desde && desde <= hoy && valor > 2000 && valor < 8000) return valor; // fuera de ese rango es una respuesta rara
  }
  return null;
}

/** TRM de hoy, o null si no se pudo consultar (quien llama no debe inventar la tasa). */
export async function trmHoy(): Promise<number | null> {
  const hoy = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Bogota", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  try {
    const r = await fetch(URL_TRM, { signal: AbortSignal.timeout(8000), next: { revalidate: 3600 } });
    const j = await r.json();
    return r.ok && Array.isArray(j) ? trmVigente(j, hoy) : null;
  } catch {
    return null;
  }
}

export const copDeUsd = (usd: number, trm: number) => Math.round(usd * trm);

// Precio de ALMA por fecha (decisión de Fer, 11-dic-2026), en hora de Colombia (UTC-5).
// Cambia solo, sin tocar la base: lo leen la landing (temarioPublico) y el cobro (compra-curso: Wompi en COP, Bold en USD).
//   · hasta el 30-dic-2026 23:59  → COP 250.000 · USD 74  (precio de lanzamiento; el VSL dice 74)
//   · 31-dic-2026, solo ese día   → COP 100.000 · USD 29  (flash de fin de año)
//   · desde el 1-ene-2027         → COP 500.000 · USD 149 (precio regular)
// COP es para compradores de Colombia (IVA incluido, PSE, Nequi o tarjeta); USD para el resto, con tarjeta.

export type TramoAlma = {
  id: "lanzamiento" | "flash31" | "regular";
  cop: number;
  usd: number;
  pildora: string;
  nota: string;
  etiqueta: string; // frase corta junto al precio en la landing
};

const TRAMOS: { hasta: string | null; tramo: TramoAlma }[] = [
  {
    hasta: "2026-12-31T00:00:00-05:00",
    tramo: {
      id: "lanzamiento", cop: 250_000, usd: 74,
      pildora: "Precio de lanzamiento · hasta el 30 de diciembre",
      etiqueta: "Precio de lanzamiento hasta el 30 de diciembre",
      nota: "Precio de lanzamiento hasta el 30 de diciembre de 2026 a las 11:59 p. m., hora de Colombia. Desde el 1 de enero, ALMA queda en COP 500.000. Pagas una sola vez (en pesos con Wompi: tarjeta, PSE o Nequi) y entras a la sala de espera de ALMA: ya ves la bienvenida, y cada lección grabada te llega al correo cuando se libera.",
    },
  },
  {
    hasta: "2027-01-01T00:00:00-05:00",
    tramo: {
      id: "flash31", cop: 100_000, usd: 29,
      pildora: "Solo hoy, 31 de diciembre · COP 100.000",
      etiqueta: "Solo hoy, 31 de diciembre",
      nota: "Precio de fin de año, solo hoy 31 de diciembre de 2026 hasta las 11:59 p. m., hora de Colombia. Desde mañana ALMA queda en COP 500.000. Pagas una sola vez (en pesos con Wompi: tarjeta, PSE o Nequi) y entras de inmediato a la sala de espera de ALMA.",
    },
  },
  {
    hasta: null,
    tramo: {
      id: "regular", cop: 500_000, usd: 149,
      pildora: "ALMA by Conexión · acceso por 12 meses",
      etiqueta: "Tu precio",
      nota: "Pagas una sola vez (en pesos con Wompi: tarjeta, PSE o Nequi) y entras al área de ALMA con tu correo: las lecciones, las plantillas y los asistentes quedan disponibles 12 meses.",
    },
  },
];

export function tramoAlma(ahora: Date = new Date()): TramoAlma {
  for (const { hasta, tramo } of TRAMOS) {
    if (!hasta || ahora.getTime() < new Date(hasta).getTime()) return tramo;
  }
  return TRAMOS[TRAMOS.length - 1].tramo;
}

/** Cuánto cuesta empezar, en USD: ALMA + 1 mes de Claude Pro (20) + dominio (8), redondeado a la decena. */
export const totalEmpezarUsd = (t: TramoAlma = tramoAlma()) => Math.round((t.usd + 20 + 8) / 10) * 10;

/** Línea del precio vigente y lo que viene después, para la sección de fechas y el resumen de compra. null = precio regular. */
export function avisoPrecioAlma(t: TramoAlma = tramoAlma()): { titulo: string; texto: string } | null {
  if (t.id === "regular") return null;
  return {
    titulo: t.id === "lanzamiento"
      ? "Precio de lanzamiento: COP 250.000 · USD 74 hasta el 30 de diciembre, 11:59 p. m. hora de Colombia."
      : "Solo hoy, 31 de diciembre: COP 100.000 · USD 29 hasta las 11:59 p. m. hora de Colombia.",
    texto: t.id === "lanzamiento"
      ? "El 31 de diciembre, solo ese día, cuesta COP 100.000 · USD 29. Desde el 1 de enero de 2027 queda en COP 500.000 · USD 149. ALMA sigue a la venta."
      : "Desde mañana, 1 de enero de 2027, queda en COP 500.000 · USD 149. ALMA sigue a la venta.",
  };
}

/** Devuelve el curso con el precio vigente si es ALMA; cualquier otro curso queda igual. */
export function conPrecioVigente<T extends { precio_usd: number | null; precio_cop: number | null }>(slug: string, curso: T, ahora: Date = new Date()): T {
  if (slug !== "alma") return curso;
  const t = tramoAlma(ahora);
  return { ...curso, precio_usd: t.usd, precio_cop: t.cop };
}

// Consejo Real · Estrategia de Marca y Ventas 1 a 1 con Fernanda Conde (aprobada por Fer el 1-dic-2026).
// Dos sesiones de 60 min: Sesión 1 «El Consejo» (estrategia) y Sesión 2 «La Investidura» (implementación), de 3 a 5 días después.
// Sin garantía: entregables claros. Datos que comparten la landing, la compra y la página de gracias (sin secretos).

export const CONSEJO = {
  nombre: "Consejo Real",
  nombreLargo: "Consejo Real · Estrategia de Marca y Ventas 1 a 1",
  sesion1: "El Consejo",
  sesion2: "La Investidura",
  ruta: "/consejo-real",
  precioUsd: 147,
  valorReferenciaUsd: 347,
  refBold: "CRL",
  // Tiempos que Fer se compromete a cumplir (1-dic-2026).
  entregaGrabaciones: "48 horas",
  entregaPlan: "48 horas antes de la Sesión 2",
  plazoSesion2: "15 días",
  // Cupos: se actualizan A MANO y siempre deben ser reales.
  cuposMes: "Diciembre: 4 cupos",
  whatsapp: "573044166768",
};

export const waConsejo = (texto: string) => `https://wa.me/${CONSEJO.whatsapp}?text=${encodeURIComponent(texto)}`;
export const WA_DUDA = waConsejo("Hola Fer, tengo una duda sobre el Consejo Real antes de reservar.");
export const WA_PAGUE = (nombre: string) => waConsejo(`Hola Fer, soy ${nombre}. Ya pagué mi Consejo Real y quiero agendar mis 2 sesiones.`);

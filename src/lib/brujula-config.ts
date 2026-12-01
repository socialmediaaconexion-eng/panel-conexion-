// Brújula de Marca y Ventas · consultoría 1 a 1 con Fernanda Conde (aprobada por Fer el 1-dic-2026).
// Datos que comparten la landing, la compra y la página de gracias (sin secretos: se puede usar en el cliente).

export const BRUJULA = {
  nombre: "Brújula de Marca y Ventas",
  ruta: "/brujula",
  precioUsd: 147,
  refBold: "BRU",
  // Cupos: se actualizan A MANO y siempre deben ser reales.
  cuposMes: "Diciembre: 4 cupos",
  whatsapp: "573044166768",
};

export const waBrujula = (texto: string) => `https://wa.me/${BRUJULA.whatsapp}?text=${encodeURIComponent(texto)}`;
export const WA_DUDA = waBrujula("Hola Fer, tengo una duda sobre la Brújula de Marca y Ventas antes de reservar.");
export const WA_RESERVA = waBrujula("Hola Fer, quiero mi Brújula de Marca y Ventas. ¿Qué fechas tienes disponibles?");
export const WA_PAGUE = (nombre: string) => waBrujula(`Hola Fer, soy ${nombre}. Ya pagué mi Brújula de Marca y Ventas y quiero agendar mi sesión.`);

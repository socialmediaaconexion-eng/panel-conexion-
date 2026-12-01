import { HOYSI } from "@/lib/hoysi";

// HOY SÍ está oculto al público (HOYSI.paginaVisible = false): su landing, compra y gracias responden 404.
// En el panel se sigue viendo, pero marcado, para que nadie mande el link ni lo confunda con ALMA.
export const cursoOculto = (slug?: string | null) => slug === HOYSI.slug && !HOYSI.paginaVisible;
export const ETIQUETA_OCULTO = "Oculto al público";

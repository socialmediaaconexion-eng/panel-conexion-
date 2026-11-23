"use server";

import { HOYSI } from "@/lib/hoysi";
import { procesarCompra } from "@/lib/compra-curso";
import { procesarEspera, type EstadoEspera } from "@/lib/lista-espera";

// Compra de HOY SÍ: misma lógica que ALMA (src/lib/compra-curso.ts). Cerrada mientras HOYSI.ventaAbierta = false.
export async function comprarHoySi(_prev: string | null, formData: FormData): Promise<string | null> {
  return procesarCompra(HOYSI.slug, formData);
}

// Lista de espera mientras la venta está cerrada.
export async function unirseEsperaHoySi(_prev: EstadoEspera, formData: FormData): Promise<EstadoEspera> {
  return procesarEspera(HOYSI.slug, formData, HOYSI.espera.ok);
}

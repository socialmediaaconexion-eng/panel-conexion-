"use server";

import { WORKSHOP } from "@/lib/workshop";
import { procesarCompra } from "@/lib/compra-curso";

// Compra de ALMA: la lógica es la misma para todos los cursos (src/lib/compra-curso.ts).
export async function comprarWorkshop(_prev: string | null, formData: FormData): Promise<string | null> {
  return procesarCompra(WORKSHOP.slug, formData);
}

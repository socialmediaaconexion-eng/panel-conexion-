"use server";

import { procesarPagoImplementacion } from "@/lib/implementacion";

export async function pagarImplementacion(_prev: string | null, formData: FormData) {
  return procesarPagoImplementacion(formData);
}

"use server";

import { procesarCompraConsejo } from "@/lib/consejo-real";

export async function comprarConsejo(_prev: string | null, formData: FormData) {
  return procesarCompraConsejo(formData);
}

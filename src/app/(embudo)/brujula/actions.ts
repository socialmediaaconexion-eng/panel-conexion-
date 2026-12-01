"use server";

import { procesarCompraBrujula } from "@/lib/brujula";

export async function comprarBrujula(_prev: string | null, formData: FormData) {
  return procesarCompraBrujula(formData);
}

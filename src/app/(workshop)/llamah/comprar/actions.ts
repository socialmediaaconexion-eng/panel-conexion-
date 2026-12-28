"use server";

import { procesarCompra } from "@/lib/compra-curso";

export async function comprarMachineContent(_prev: string | null, formData: FormData): Promise<string | null> {
  return procesarCompra("machine-content", formData);
}

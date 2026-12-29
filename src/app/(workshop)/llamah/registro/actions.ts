"use server";

import { registrarAClase, type EstadoRegistro } from "@/lib/llamah-clase";

export async function registrarse(_prev: EstadoRegistro, f: FormData): Promise<EstadoRegistro> {
  return registrarAClase(f);
}

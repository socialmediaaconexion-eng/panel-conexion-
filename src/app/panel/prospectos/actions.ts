"use server";

import { revalidatePath } from "next/cache";
import { requireSeller } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { ESTADOS_PROSPECTO } from "@/lib/prospectos";

type Res = { error?: string; ok?: string } | null;

// Seguimiento de un prospecto: cualquier persona activa del equipo (closers incluidos) puede actualizarlo.
// Solo se tocan los campos de seguimiento; los datos investigados no se editan desde aquí.
export async function guardarSeguimiento(_prev: Res, formData: FormData): Promise<Res> {
  const { seller } = await requireSeller();
  const id = String(formData.get("id") ?? "");
  const estado = String(formData.get("estado") ?? "");
  if (!id) return { error: "Falta el prospecto." };
  if (!(estado in ESTADOS_PROSPECTO)) return { error: "Estado no válido." };
  const notas = String(formData.get("notas") ?? "").trim().slice(0, 2000) || null;
  const proximo_paso = String(formData.get("proximo_paso") ?? "").trim().slice(0, 300) || null;

  const admin = createAdminClient();
  const { data: antes } = await admin.from("prospectos").select("estado, asignado_a").eq("id", id).maybeSingle();
  if (!antes) return { error: "Ese prospecto ya no existe." };

  const cambio: Record<string, unknown> = { estado, notas, proximo_paso, updated_at: new Date().toISOString() };
  if (estado !== antes.estado && estado !== "nuevo") cambio.ultimo_contacto = new Date().toISOString();
  if (!antes.asignado_a && estado !== "nuevo") cambio.asignado_a = seller.id;

  const { error } = await admin.from("prospectos").update(cambio).eq("id", id);
  if (error) return { error: "No se pudo guardar. Intenta de nuevo." };
  revalidatePath("/panel/prospectos");
  return { ok: "Guardado." };
}

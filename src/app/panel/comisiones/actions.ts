"use server";

import { revalidatePath } from "next/cache";
import { requireGestor } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";

type Res = { error?: string; ok?: string } | null;
const MONEDAS = ["MXN", "COP", "USD"];
// Acepta "4000", "4.000", "4,000" o "4000,50". Los separadores de miles se quitan.
function num(v: FormDataEntryValue | null) {
  const s = String(v ?? "").replace(/[^\d.,]/g, "");
  if (!s) return NaN;
  if (/^\d{1,3}([.,]\d{3})+$/.test(s)) return Number(s.replace(/[.,]/g, ""));
  return Number(s.replace(",", "."));
}

export async function crearComision(_prev: Res, formData: FormData): Promise<Res> {
  await requireGestor();
  const seller_id = String(formData.get("seller_id") ?? "");
  const cliente = String(formData.get("cliente") ?? "").trim().slice(0, 120);
  const concepto = String(formData.get("concepto") ?? "").trim().slice(0, 200);
  const moneda = String(formData.get("moneda") ?? "MXN");
  const monto_total = num(formData.get("monto_total"));
  const pagado = num(formData.get("pagado"));
  const notas = String(formData.get("notas") ?? "").trim().slice(0, 1000) || null;
  if (!seller_id || !cliente || !concepto) return { error: "Elige a quién, el cliente y el concepto." };
  if (!MONEDAS.includes(moneda)) return { error: "Moneda no válida." };
  if (!Number.isFinite(monto_total) || monto_total <= 0) return { error: "El total de la comisión debe ser mayor que cero." };
  if (Number.isFinite(pagado) && pagado > monto_total) return { error: "Lo pagado no puede ser mayor que el total." };

  const admin = createAdminClient();
  const { data, error } = await admin.from("comisiones").insert({ seller_id, cliente, concepto, moneda, monto_total, notas }).select("id").single();
  if (error || !data) return { error: "No se pudo guardar la comisión." };
  if (Number.isFinite(pagado) && pagado > 0) {
    await admin.from("comision_pagos").insert({ comision_id: data.id, monto: pagado, nota: "Pago inicial" });
  }
  revalidatePath("/panel/comisiones");
  return { ok: "Comisión guardada." };
}

export async function registrarPagoComision(_prev: Res, formData: FormData): Promise<Res> {
  await requireGestor();
  const comision_id = String(formData.get("comision_id") ?? "");
  const monto = num(formData.get("monto"));
  const fecha = String(formData.get("fecha") ?? "") || new Date().toISOString().slice(0, 10);
  const nota = String(formData.get("nota") ?? "").trim().slice(0, 300) || null;
  if (!comision_id) return { error: "Falta la comisión." };
  if (!Number.isFinite(monto) || monto <= 0) return { error: "El monto debe ser mayor que cero." };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) return { error: "Fecha no válida." };

  const admin = createAdminClient();
  const [{ data: c }, { data: pagos }] = await Promise.all([
    admin.from("comisiones").select("monto_total").eq("id", comision_id).maybeSingle(),
    admin.from("comision_pagos").select("monto").eq("comision_id", comision_id),
  ]);
  if (!c) return { error: "Esa comisión ya no existe." };
  const pagado = (pagos ?? []).reduce((s, p) => s + Number(p.monto), 0);
  if (pagado + monto > Number(c.monto_total) + 0.001) return { error: "Con ese pago se pasaría del total de la comisión." };

  const { error } = await admin.from("comision_pagos").insert({ comision_id, monto, fecha, nota });
  if (error) return { error: "No se pudo registrar el pago." };
  revalidatePath("/panel/comisiones");
  return { ok: "Pago registrado." };
}

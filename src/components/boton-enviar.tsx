"use client";

import { useFormStatus } from "react-dom";

// Botón de envío para formularios con server action: se deshabilita y cambia el texto mientras guarda.
// tono: "primario" (rojo), "secundario" (con borde) o "peligro" (para quitar o borrar).
export function BotonEnviar({
  children,
  enviando = "Guardando…",
  tono = "secundario",
  chico = false,
}: {
  children: React.ReactNode;
  enviando?: string;
  tono?: "primario" | "secundario" | "peligro";
  chico?: boolean;
}) {
  const { pending } = useFormStatus();
  const clase = [tono === "secundario" ? "ghost" : tono === "peligro" ? "danger" : "", chico ? "small" : ""].filter(Boolean).join(" ");
  return (
    <button type="submit" className={clase || undefined} disabled={pending} aria-busy={pending}>
      {pending ? enviando : children}
    </button>
  );
}

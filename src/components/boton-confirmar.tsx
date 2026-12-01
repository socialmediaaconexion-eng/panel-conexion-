"use client";

import { BotonEnviar } from "./boton-enviar";

// Formulario de un solo botón que pide confirmación antes de enviar (borrar, quitar, revocar…).
export function BotonConfirmar({
  action,
  texto,
  pregunta,
  tono = "peligro",
  enviando = "Procesando…",
}: {
  action: () => Promise<void>;
  texto: string;
  pregunta: string;
  tono?: "peligro" | "secundario";
  enviando?: string;
}) {
  return (
    <form action={action} onSubmit={(e) => { if (!window.confirm(pregunta)) e.preventDefault(); }}>
      <BotonEnviar tono={tono} chico enviando={enviando}>{texto}</BotonEnviar>
    </form>
  );
}

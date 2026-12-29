"use client";

import { useEffect } from "react";
import { rastrear } from "@/components/rastreo";

// Registra un paso del embudo al abrir la página, una vez por sesión.
export function Paso({ evento }: { evento: string }) {
  useEffect(() => {
    const k = `cx-visto-ll-${evento}`;
    try { if (sessionStorage.getItem(k)) return; sessionStorage.setItem(k, "1"); } catch {}
    rastrear(evento);
  }, [evento]);
  return null;
}

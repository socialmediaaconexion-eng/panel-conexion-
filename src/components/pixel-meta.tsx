"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Píxel de Meta de Conexión (conjunto de datos «Master ONE CXN», portafolio Master conexion; Fer, 15-dic-2026).
// Solo en el embudo de ALMA (layout de (workshop)): nada de datos personales en el navegador.
//   PageView en cada página · ViewContent en /clase-alma y /workshop · InitiateCheckout al enviar el formulario de compra
//   · Purchase en la página de gracias cuando el acceso queda activo (PixelCompra, con eventID para deduplicar con CAPI).
export const PIXEL_META = process.env.NEXT_PUBLIC_META_PIXEL_ID || "620215154033298";

type Fbq = ((...a: unknown[]) => void) & { callMethod?: (...a: unknown[]) => void; queue?: unknown[]; loaded?: boolean; version?: string; push?: unknown };
declare global { interface Window { fbq?: Fbq; _fbq?: Fbq } }

function cargar() {
  if (typeof window === "undefined" || window.fbq) return;
  const f = function (...a: unknown[]) { if (f.callMethod) f.callMethod(...a); else f.queue!.push(a); } as Fbq;
  f.queue = []; f.loaded = true; f.version = "2.0"; f.push = f;
  window.fbq = f; window._fbq = f;
  const s = document.createElement("script");
  s.async = true; s.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(s);
  f("init", PIXEL_META);
}

export function pixel(evento: string, datos?: Record<string, unknown>, eventID?: string) {
  if (typeof window === "undefined" || !window.fbq) return;
  if (eventID) window.fbq("track", evento, datos ?? {}, { eventID });
  else window.fbq("track", evento, datos ?? {});
}

const CONTENIDO = { content_name: "ALMA", content_ids: ["alma"], content_type: "product" };
const LLAMAH = { content_name: "Machine Content", content_ids: ["machine-content"], content_type: "product" };
const contenido = () => (window.location.pathname.startsWith("/llamah") ? LLAMAH : CONTENIDO);

export function PixelMeta() {
  const ruta = usePathname();
  useEffect(() => { cargar(); }, []);
  useEffect(() => {
    cargar();
    pixel("PageView");
    if (ruta === "/clase-alma" || ruta === "/workshop") pixel("ViewContent", CONTENIDO);
  }, [ruta]);
  useEffect(() => {
    const enviar = (e: SubmitEvent) => {
      if ((e.target as HTMLElement)?.matches?.("form.ws-compra")) pixel("InitiateCheckout", contenido());
    };
    document.addEventListener("submit", enviar, true);
    return () => document.removeEventListener("submit", enviar, true);
  }, []);
  return null;
}

/** Compra confirmada: se manda una sola vez por inscripción (aunque la página se recargue). */
export function PixelCompra({ id, valor, moneda }: { id: string; valor: number; moneda: string }) {
  useEffect(() => {
    const k = `cx-compra-${id}`;
    try { if (localStorage.getItem(k)) return; } catch {}
    let n = 0;
    const t = setInterval(() => {
      if (window.fbq || ++n > 20) {
        clearInterval(t);
        pixel("Purchase", { ...contenido(), value: valor, currency: moneda }, `compra-${id}`);
        try { localStorage.setItem(k, "1"); } catch {}
      }
    }, 250);
    return () => clearInterval(t);
  }, [id, valor, moneda]);
  return null;
}

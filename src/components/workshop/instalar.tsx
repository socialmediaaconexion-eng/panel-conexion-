"use client";

import { useEffect, useState } from "react";

type PromptInstalar = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: "accepted" | "dismissed" }> };
type Equipo = "ios" | "android" | "pc";

const PASOS: Record<Equipo, React.ReactNode> = {
  ios: <>Toca <strong>Compartir</strong> (el cuadro con la flecha) y luego <strong>Agregar a inicio</strong>.</>,
  android: <>Toca el menú de los <strong>tres puntos</strong> del navegador y luego <strong>Instalar app</strong> o <strong>Agregar a la pantalla principal</strong>.</>,
  pc: <>Abre <strong>conexionteam.app/curso</strong> en el navegador de tu celular, entra con tu usuario y toca «Instalar en mi celular».</>,
};

// Botón "Instalar en mi celular". Si el navegador deja instalar (beforeinstallprompt), abre la ventana del sistema;
// si no, muestra los pasos de ese equipo. Instalada, no se muestra.
// `tarjeta`: versión grande de la portada del curso, visible también en computador.
export function Instalar({ tarjeta = false }: { tarjeta?: boolean }) {
  const [prompt, setPrompt] = useState<PromptInstalar | null>(null);
  const [equipo, setEquipo] = useState<Equipo>("pc");
  const [ayuda, setAyuda] = useState(false);
  const [instalada, setInstalada] = useState(true);

  useEffect(() => {
    const standalone = window.matchMedia("(display-mode: standalone)").matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
    setInstalada(standalone);
    const ua = navigator.userAgent;
    const ipad = /macintosh/i.test(ua) && navigator.maxTouchPoints > 1;
    setEquipo(/iphone|ipad|ipod/i.test(ua) || ipad ? "ios" : /android/i.test(ua) ? "android" : "pc");
    const antes = (e: Event) => { e.preventDefault(); setPrompt(e as PromptInstalar); };
    const listo = () => { setInstalada(true); setPrompt(null); };
    window.addEventListener("beforeinstallprompt", antes);
    window.addEventListener("appinstalled", listo);
    return () => { window.removeEventListener("beforeinstallprompt", antes); window.removeEventListener("appinstalled", listo); };
  }, []);

  if (instalada || (!tarjeta && !prompt && equipo === "pc")) return null;

  const directo = prompt && (equipo !== "pc" || !tarjeta);
  const tocar = async () => {
    if (!directo) { setAyuda(!ayuda); return; }
    await prompt.prompt();
    await prompt.userChoice.catch(() => null);
    setPrompt(null);
  };
  const boton = (
    <button type="button" className={tarjeta ? undefined : "ghost alu-instalar"} onClick={tocar} aria-expanded={directo ? undefined : ayuda}>
      {!tarjeta && <span aria-hidden="true">＋</span>} Instalar en mi celular
    </button>
  );

  if (tarjeta) {
    return (
      <section className="alu-card alu-app" aria-label="Instalar la app">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/llamah/icon-192.png" alt="" />
        <div>
          <p><strong>Ten LLAMAH siempre en tu celular</strong><br />Queda como una app en tu pantalla de inicio.</p>
          {boton}
          {ayuda && !directo && <p role="status">{PASOS[equipo]}</p>}
        </div>
      </section>
    );
  }
  return (
    <div className="alu-instalar-ios">
      {boton}
      {ayuda && !directo && <p className="muted small">{PASOS[equipo]}</p>}
    </div>
  );
}

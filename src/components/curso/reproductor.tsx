"use client";

import { useCallback, useEffect, useRef, useState, useTransition } from "react";
import type { FuenteVideo } from "@/lib/video";

type Vacio = { titulo: string; texto: string };
const VACIO: Vacio = { titulo: "Video disponible pronto", texto: "Estamos terminando de grabarlo. Mientras tanto, revisa la descripción y los recursos de la lección." };

// Velocidades que puede elegir la alumna. La elección se recuerda en este navegador para las demás lecciones.
const VELOCIDADES = [0.75, 1, 1.25, 1.5, 1.75, 2] as const;
const CLAVE_VELOCIDAD = "alu-velocidad";

function velocidadGuardada(): number {
  try {
    const v = Number(window.localStorage.getItem(CLAVE_VELOCIDAD));
    return (VELOCIDADES as readonly number[]).includes(v) ? v : 1;
  } catch { return 1; }
}

function etiqueta(v: number) {
  return `${String(v).replace(".", ",")}×`;
}

function BarraVelocidad({ valor, alCambiar }: { valor: number; alCambiar: (v: number) => void }) {
  return (
    <div className="alu-velocidad" role="group" aria-label="Velocidad del video">
      <span className="alu-velocidad-tit">Velocidad</span>
      {VELOCIDADES.map((v) => (
        <button key={v} type="button" className={v === valor ? "on" : undefined} aria-pressed={v === valor} onClick={() => alCambiar(v)}>
          {etiqueta(v)}
        </button>
      ))}
    </div>
  );
}

// Reproductor de la lección: YouTube (no listado) y Vimeo en iframe; mp4 directo con <video>.
// Con mp4, al terminar el video la lección se marca como vista sola. Sin video: aviso amable (o el de la demo).
// Velocidad: con mp4 se aplica directo; con YouTube, por la API del iframe (enablejsapi=1). Vimeo usa la de su propio reproductor.
export function Reproductor({ fuente, titulo, alTerminar, vacio = VACIO }: { fuente: FuenteVideo; titulo: string; alTerminar?: () => Promise<void>; vacio?: Vacio }) {
  const [, start] = useTransition();
  const [velocidad, setVelocidad] = useState(1);
  const videoRef = useRef<HTMLVideoElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const aplicar = useCallback((v: number) => {
    if (videoRef.current) videoRef.current.playbackRate = v;
    const win = iframeRef.current?.contentWindow;
    if (win && fuente.tipo === "youtube") {
      win.postMessage(JSON.stringify({ event: "listening", id: "alu" }), "*");
      win.postMessage(JSON.stringify({ event: "command", func: "setPlaybackRate", args: [v] }), "*");
    }
  }, [fuente.tipo]);

  useEffect(() => { setVelocidad(velocidadGuardada()); }, []);
  useEffect(() => { aplicar(velocidad); }, [velocidad, aplicar]);

  const cambiar = (v: number) => {
    setVelocidad(v);
    try { window.localStorage.setItem(CLAVE_VELOCIDAD, String(v)); } catch { /* modo privado: solo para esta lección */ }
  };

  if (fuente.tipo === "ninguno") {
    return (
      <div className="alu-video alu-video-vacio" role="img" aria-label={vacio.titulo}>
        <span className="alu-pronto">
          <span className="alu-pronto-ico" aria-hidden="true">▶</span>
          <strong>{vacio.titulo}</strong>
          <span>{vacio.texto}</span>
        </span>
      </div>
    );
  }
  if (fuente.tipo === "archivo") {
    return (
      <>
        <div className="alu-video">
          <video ref={videoRef} src={fuente.src} controls playsInline preload="metadata" controlsList="nodownload"
            onLoadedMetadata={() => aplicar(velocidad)}
            onEnded={() => alTerminar && start(() => alTerminar())} />
        </div>
        <BarraVelocidad valor={velocidad} alCambiar={cambiar} />
      </>
    );
  }
  return (
    <>
      <div className="alu-video">
        <iframe
          ref={iframeRef}
          src={fuente.embed}
          title={titulo}
          loading="lazy"
          onLoad={() => { if (fuente.tipo === "youtube") window.setTimeout(() => aplicar(velocidad), 800); }}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
      {fuente.tipo === "youtube" && <BarraVelocidad valor={velocidad} alCambiar={cambiar} />}
    </>
  );
}

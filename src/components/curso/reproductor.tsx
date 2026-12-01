"use client";

import { useTransition } from "react";
import type { FuenteVideo } from "@/lib/video";

type Vacio = { titulo: string; texto: string };
const VACIO: Vacio = { titulo: "Video disponible pronto", texto: "Estamos terminando de grabarlo. Mientras tanto, revisa la descripción y los recursos de la lección." };

// Reproductor de la lección: YouTube (no listado) y Vimeo en iframe; mp4 directo con <video>.
// Con mp4, al terminar el video la lección se marca como vista sola. Sin video: aviso amable (o el de la demo).
export function Reproductor({ fuente, titulo, alTerminar, vacio = VACIO }: { fuente: FuenteVideo; titulo: string; alTerminar?: () => Promise<void>; vacio?: Vacio }) {
  const [, start] = useTransition();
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
      <div className="alu-video">
        <video src={fuente.src} controls playsInline preload="metadata" controlsList="nodownload" onEnded={() => alTerminar && start(() => alTerminar())} />
      </div>
    );
  }
  return (
    <div className="alu-video">
      <iframe
        src={fuente.embed}
        title={titulo}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </div>
  );
}

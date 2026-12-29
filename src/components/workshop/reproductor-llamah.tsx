"use client";

import { useState } from "react";
import { rastrear } from "@/components/rastreo";
import type { FuenteVideo } from "@/lib/video";

// La clase no carga hasta que la persona toca: así el play se cuenta de verdad y la página abre rápido.
export function ReproductorLlamah({ fuente }: { fuente: FuenteVideo }) {
  const [abierta, setAbierta] = useState(false);
  if (fuente.tipo === "ninguno") return <div className="ll-clase-video ll-clase-vacia"><p>La clase está por salir. Muy pronto la ves aquí.</p></div>;
  if (!abierta) return (
    <button type="button" className="ll-clase-video ll-clase-play" onClick={() => { setAbierta(true); rastrear("workshop_video_play"); }}>
      <span aria-hidden="true">▶</span>Ver la clase
    </button>
  );
  return (
    <div className="ll-clase-video">
      {fuente.tipo === "archivo"
        ? <video src={fuente.src} controls autoPlay playsInline />
        : <iframe src={`${fuente.embed}&autoplay=1`} title="Clase de 11 minutos" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowFullScreen />}
    </div>
  );
}

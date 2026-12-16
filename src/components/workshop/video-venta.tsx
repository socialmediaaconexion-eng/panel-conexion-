"use client";

import { useRef, useState } from "react";
import { rastrear } from "@/components/rastreo";
import { idYoutube } from "@/components/workshop/video-clase";

// Video de venta del workshop (16:9) con portada de marca. Mientras `listo` sea false (no se ha subido
// public/workshop-vsl.mp4), la portada no intenta reproducir: lleva a la sección "Qué aprenderás".
// `src` puede ser un .mp4 o un enlace de YouTube: con YouTube, al tocar la portada se carga el reproductor (sin cookies).
// ALMA usa los valores por defecto; otros cursos pasan su evento, su marca y el ancla a la que lleva la portada.
export function VideoVenta({ src, poster, listo, titulo, eventoPlay = "workshop_video_play", logo = "/logo-alma.png", marca, ancla = "aprenderas", pendiente = "El video llega muy pronto · mira qué vas a aprender" }: {
  src: string; poster: string; listo: boolean; titulo: string;
  eventoPlay?: string; logo?: string | null; marca?: React.ReactNode; ancla?: string; pendiente?: string;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const [iniciado, setIniciado] = useState(false);
  const [hecho, setHecho] = useState(false);
  const yt = idYoutube(src);

  function play() {
    if (!listo) { document.getElementById(ancla)?.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
    setIniciado(true);
    if (yt) { if (!hecho) { setHecho(true); rastrear(eventoPlay); } return; }
    requestAnimationFrame(() => video.current?.play().catch(() => {}));
  }

  return (
    <div className={`vsl${iniciado ? " vsl-on" : ""}`}>
      {listo && yt && iniciado && (
        <iframe
          className="vsl-yt"
          src={`https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
          title={titulo}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
        />
      )}
      {listo && !yt && (
        <video
          ref={video} controls={iniciado} preload="metadata" playsInline poster={poster}
          onPlay={() => { setIniciado(true); if (!hecho) { setHecho(true); rastrear(eventoPlay); } }}
        >
          <source src={src} type="video/mp4" />
        </video>
      )}
      {!iniciado && (
        <button
          type="button"
          className="vsl-portada con-foto"
          style={{ backgroundImage: `linear-gradient(180deg, rgba(13,13,15,.15), rgba(13,13,15,.75)), url(${poster}), radial-gradient(90% 120% at 50% 40%, #1d1d22 0%, #0d0d0f 60%, #050506 100%)` }}
          onClick={play}
          aria-label={`Reproducir el video: ${titulo}`}
        >
          <span className="vsl-grano" aria-hidden="true" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {marca ?? (logo && <img src={logo} alt="" className="vsl-logo" />)}
          <span className="vsl-play" aria-hidden="true"><span /></span>
          <span className="vsl-texto">
            <strong>{titulo}</strong>
            <span>{listo ? "Video · activa el sonido" : pendiente}</span>
          </span>
        </button>
      )}
    </div>
  );
}

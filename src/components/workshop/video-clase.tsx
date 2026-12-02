"use client";

import { useEffect, useRef, useState } from "react";
import { rastrear } from "@/components/rastreo";

// Video de la página de anuncios (/clase-alma). Arranca solo y en silencio; al tocar, vuelve al inicio con sonido.
// `children` (la oferta) aparece cuando la persona ha llegado al segundo `apareceEn`, y queda visible si vuelve otro día.
// Sin `src` (el VSL final todavía no está subido) o si el video falla, la oferta se muestra de una vez: nadie se queda sin comprar.
const CLAVE = "cx-clase-alma-oferta";

export function VideoClase({ src, poster, apareceEn, aviso, accion, bajo, children }: {
  src: string | null; poster: string; apareceEn: number; aviso: string; accion: string; bajo?: React.ReactNode; children: React.ReactNode;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const barra = useRef<HTMLSpanElement>(null);
  const [sonido, setSonido] = useState(false);
  const [pausado, setPausado] = useState(false);
  const [oferta, setOferta] = useState(!src);

  useEffect(() => {
    const q = new URLSearchParams(location.search);
    let vista = false;
    try { vista = localStorage.getItem(CLAVE) === "1"; } catch {}
    if (vista || q.has("oferta")) setOferta(true);
    // React no siempre escribe `muted` en el HTML, y sin él el celular bloquea el arranque automático.
    const v = video.current;
    if (!v) return;
    v.muted = true;
    v.play().catch(() => {});
    if (v.error) setOferta(true);
  }, []);

  function escuchar() {
    const v = video.current;
    if (!v) return;
    v.muted = false;
    v.currentTime = 0;
    setSonido(true);
    rastrear("workshop_video_play");
    v.play().catch(() => setPausado(true));
  }

  function alternar() {
    const v = video.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {}); else v.pause();
  }

  return (
    <>
      <div className="clase-video">
        {src ? (
          <>
            <video
              ref={video} src={src} poster={poster} autoPlay muted loop={!sonido} playsInline preload="auto"
              onPlay={() => setPausado(false)} onPause={() => setPausado(true)} onError={() => setOferta(true)}
              onTimeUpdate={(e) => {
                const v = e.currentTarget;
                if (barra.current && v.duration) barra.current.style.width = `${(v.currentTime / v.duration) * 100}%`;
                // Solo cuenta con sonido: la vista previa en silencio no abre la oferta.
                if (!v.muted && v.currentTime >= apareceEn) {
                  setOferta(true);
                  try { localStorage.setItem(CLAVE, "1"); } catch {}
                }
              }}
            />
            {sonido ? (
              <button type="button" className="clase-toque" onClick={alternar} aria-label={pausado ? "Seguir viendo el video" : "Pausar el video"}>
                {pausado && <span className="vsl-play" aria-hidden="true"><span /></span>}
              </button>
            ) : (
              <button type="button" className="clase-toque" onClick={escuchar}>
                <span className="clase-sonido">
                  <strong>{aviso}</strong>
                  <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M11 4.7a.7.7 0 0 0-1.2-.5L6.4 7.6A1.4 1.4 0 0 1 5.4 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.4a1.4 1.4 0 0 1 1 .4l3.4 3.4a.7.7 0 0 0 1.2-.5z" /><line x1="22" x2="16" y1="9" y2="15" /><line x1="16" x2="22" y1="9" y2="15" />
                  </svg>
                  <span>{accion}</span>
                </span>
              </button>
            )}
            <span className="clase-barra" aria-hidden="true"><span ref={barra} /></span>
          </>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={poster} alt="Fernanda Conde presenta ALMA" />
        )}
      </div>
      {bajo}
      <div className="clase-oferta" hidden={!oferta}>{children}</div>
    </>
  );
}

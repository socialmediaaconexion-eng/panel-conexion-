"use client";

import { useEffect, useRef, useState } from "react";
import { rastrear } from "@/components/rastreo";

// Video de la página de anuncios (/clase-alma). Arranca solo y en silencio; al tocar, vuelve al inicio con sonido.
// `children` (la oferta) aparece cuando la persona ha llegado al segundo `apareceEn`, y queda visible si vuelve otro día.
// Sin `src` o si el video falla, la oferta se muestra de una vez: nadie se queda sin comprar.
// `src` puede ser un .mp4 o un enlace de YouTube (no listado): con YouTube se usa su API de iframe.
const CLAVE = "cx-clase-alma-oferta";

export function idYoutube(src: string | null): string | null {
  if (!src) return null;
  const m = src.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/))([\w-]{11})/);
  return m ? m[1] : null;
}

// Lo mínimo de la API de YouTube que se usa aquí.
interface ReproductorYT {
  playVideo(): void; pauseVideo(): void; mute(): void; unMute(): void; isMuted(): boolean;
  seekTo(s: number, permitir: boolean): void; getCurrentTime(): number; getDuration(): number; getPlayerState(): number; destroy(): void;
}
type VentanaYT = Window & { YT?: { Player: new (el: HTMLElement, op: object) => ReproductorYT }; onYouTubeIframeAPIReady?: () => void };

function cargarApiYoutube(): Promise<void> {
  const w = window as VentanaYT;
  if (w.YT?.Player) return Promise.resolve();
  return new Promise((ok) => {
    const previo = w.onYouTubeIframeAPIReady;
    w.onYouTubeIframeAPIReady = () => { previo?.(); ok(); };
    if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
      const s = document.createElement("script");
      s.src = "https://www.youtube.com/iframe_api";
      document.head.appendChild(s);
    }
  });
}

export function VideoClase({ src, poster, apareceEn, aviso, accion, bajo, children }: {
  src: string | null; poster: string; apareceEn: number; aviso: string; accion: string; bajo?: React.ReactNode; children: React.ReactNode;
}) {
  const yt = idYoutube(src);
  const video = useRef<HTMLVideoElement>(null);
  const caja = useRef<HTMLDivElement>(null);
  const jugador = useRef<ReproductorYT | null>(null);
  const barra = useRef<HTMLSpanElement>(null);
  const [sonido, setSonido] = useState(false);
  const [pausado, setPausado] = useState(false);
  const [oferta, setOferta] = useState(!src);

  function abrirOferta() {
    setOferta(true);
    try { localStorage.setItem(CLAVE, "1"); } catch {}
  }

  useEffect(() => {
    const q = new URLSearchParams(location.search);
    let vista = false;
    try { vista = localStorage.getItem(CLAVE) === "1"; } catch {}
    if (vista || q.has("oferta")) setOferta(true);
    if (yt) return;
    // React no siempre escribe `muted` en el HTML, y sin él el celular bloquea el arranque automático.
    const v = video.current;
    if (!v) return;
    v.muted = true;
    v.play().catch(() => {});
    if (v.error) setOferta(true);
  }, [yt]);

  // YouTube: se crea el reproductor sin controles, en silencio y en bucle; un reloj mira el segundo para la barra y la oferta.
  useEffect(() => {
    if (!yt || !caja.current) return;
    let vivo = true, reloj = 0;
    const falla = window.setTimeout(() => { if (!jugador.current) setOferta(true); }, 12000);
    cargarApiYoutube().then(() => {
      if (!vivo || !caja.current) return;
      const w = window as VentanaYT;
      jugador.current = new w.YT!.Player(caja.current, {
        videoId: yt,
        playerVars: { autoplay: 1, mute: 1, controls: 0, playsinline: 1, rel: 0, modestbranding: 1, disablekb: 1, fs: 0, iv_load_policy: 3, loop: 1, playlist: yt },
        events: {
          onReady: (e: { target: ReproductorYT }) => { e.target.mute(); e.target.playVideo(); },
          onError: () => setOferta(true),
          onStateChange: (e: { data: number }) => { if (e.data === 1) setPausado(false); else if (e.data === 2) setPausado(true); },
        },
      });
      reloj = window.setInterval(() => {
        const p = jugador.current;
        if (!p || typeof p.getCurrentTime !== "function") return;
        const t = p.getCurrentTime(), d = p.getDuration();
        if (barra.current && d) barra.current.style.width = `${(t / d) * 100}%`;
        if (!p.isMuted() && t >= apareceEn) abrirOferta();
      }, 500);
    });
    return () => { vivo = false; window.clearTimeout(falla); window.clearInterval(reloj); jugador.current?.destroy(); jugador.current = null; };
  }, [yt, apareceEn]);

  function escuchar() {
    setSonido(true);
    rastrear("workshop_video_play");
    if (yt) {
      const p = jugador.current;
      if (!p) return;
      p.unMute(); p.seekTo(0, true); p.playVideo();
      return;
    }
    const v = video.current;
    if (!v) return;
    v.muted = false;
    v.currentTime = 0;
    v.play().catch(() => setPausado(true));
  }

  function alternar() {
    if (yt) {
      const p = jugador.current;
      if (!p) return;
      if (p.getPlayerState() === 1) p.pauseVideo(); else p.playVideo();
      return;
    }
    const v = video.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {}); else v.pause();
  }

  return (
    <>
      <div className="clase-video">
        {src ? (
          <>
            {yt ? (
              <div className="clase-yt"><div ref={caja} /></div>
            ) : (
              <video
                ref={video} src={src} poster={poster} autoPlay muted loop={!sonido} playsInline preload="auto"
                onPlay={() => setPausado(false)} onPause={() => setPausado(true)} onError={() => setOferta(true)}
                onTimeUpdate={(e) => {
                  const v = e.currentTarget;
                  if (barra.current && v.duration) barra.current.style.width = `${(v.currentTime / v.duration) * 100}%`;
                  // Solo cuenta con sonido: la vista previa en silencio no abre la oferta.
                  if (!v.muted && v.currentTime >= apareceEn) abrirOferta();
                }}
              />
            )}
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

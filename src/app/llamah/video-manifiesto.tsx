"use client";
import { useEffect, useRef, useState } from "react";

// Manifiesto de LLAMAH: arranca solo y sin sonido (los navegadores no dejan otra cosa). Horizontal en computador, vertical en celular.
export function VideoManifiesto() {
  const ref = useRef<HTMLVideoElement>(null);
  const [sonido, setSonido] = useState(false);
  const [quieto, setQuieto] = useState(true);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) v.play().catch(() => {});
  }, []);

  function tocar() {
    const v = ref.current;
    if (!v) return;
    if (v.paused || v.muted) {
      if (v.muted) v.currentTime = 0;
      v.muted = false;
      setSonido(true);
      v.play().catch(() => {});
    } else {
      v.muted = true;
      setSonido(false);
    }
  }

  return (
    <div className="pronto-video">
      <video ref={ref} muted loop playsInline preload="metadata" aria-label="Manifiesto de LLAMAH, en video"
        onPlay={() => setQuieto(false)} onPause={() => setQuieto(true)}>
        <source media="(max-width: 899px) and (orientation: portrait)" src="/llamah/manifiesto-movil.mp4" type="video/mp4" />
        <source src="/llamah/manifiesto.mp4" type="video/mp4" />
      </video>
      <div className="pronto-botones">
        <button type="button" onClick={tocar}>{sonido && !quieto ? "Quitar sonido" : "Ver con sonido"}</button>
        {!quieto && <button type="button" onClick={() => ref.current?.pause()}>Pausar</button>}
      </div>
    </div>
  );
}

"use client";

import { useEffect, useRef } from "react";

// Brasas que suben sobre la portada de LLAMAH. Se pausan fuera de pantalla y no corren con «reducir movimiento».
export function Brasas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    const g = c?.getContext("2d");
    if (!c || !g || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let w = 0, h = 0, id = 0;
    const medir = () => { w = c.width = c.clientWidth; h = c.height = c.clientHeight; };
    medir();
    const nueva = (y = h + 10) => ({ x: Math.random() * w, y, r: 0.6 + Math.random() * 1.9, v: 0.35 + Math.random() * 1.1, f: Math.random() * 6.28 });
    const brasas = Array.from({ length: innerWidth < 700 ? 34 : 70 }, () => nueva(Math.random() * h));
    const pintar = (t: number) => {
      g.clearRect(0, 0, w, h);
      g.globalCompositeOperation = "lighter";
      for (const b of brasas) {
        b.y -= b.v; b.x += Math.sin(t / 900 + b.f) * 0.4;
        if (b.y < -10) Object.assign(b, nueva());
        const a = Math.min(1, b.y / (h * 0.6)) * (0.55 + 0.45 * Math.sin(t / 160 + b.f));
        const halo = g.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r * 6);
        halo.addColorStop(0, `rgba(255,120,35,${Math.max(0, a) * 0.5})`); halo.addColorStop(1, "rgba(255,90,20,0)");
        g.fillStyle = halo;
        g.beginPath(); g.arc(b.x, b.y, b.r * 6, 0, 6.28); g.fill();
        g.fillStyle = `rgba(255,${170 + b.r * 20},90,${a})`;
        g.beginPath(); g.arc(b.x, b.y, b.r, 0, 6.28); g.fill();
      }
      id = requestAnimationFrame(pintar);
    };
    const ver = new IntersectionObserver(([e]) => { cancelAnimationFrame(id); if (e.isIntersecting) id = requestAnimationFrame(pintar); });
    ver.observe(c);
    addEventListener("resize", medir);
    return () => { cancelAnimationFrame(id); ver.disconnect(); removeEventListener("resize", medir); };
  }, []);
  return <canvas ref={ref} className="ll-brasas" aria-hidden="true" />;
}

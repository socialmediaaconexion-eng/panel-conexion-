"use client";

import { useEffect, useState } from "react";

// Barra fija inferior que aparece después del hero y se oculta al llegar al cierre (#cierre).
export function BarraWhatsapp({ href }: { href: string }) {
  const [ver, setVer] = useState(false);
  useEffect(() => {
    const cierre = document.getElementById("cierre");
    const f = () => {
      const pasado = window.scrollY > window.innerHeight * 0.8;
      const enCierre = cierre ? cierre.getBoundingClientRect().top < window.innerHeight : false;
      setVer(pasado && !enCierre);
    };
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <div className={`sticky-cta${ver ? " ver" : ""}`} aria-hidden={!ver}>
      <span>Brújula · USD 147</span>
      <a href={href} className="btn" target="_blank" rel="noopener" data-evento="cta_brujula" tabIndex={ver ? 0 : -1}>Quiero mi Brújula</a>
    </div>
  );
}

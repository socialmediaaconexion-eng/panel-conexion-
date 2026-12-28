import type { Metadata } from "next";
import { playfair } from "@/lib/fuentes-alma";
import "./pronto.css";

// Aviso «Muy pronto: LLAMAH». Aquí llegan las rutas viejas de ALMA (next.config.ts). Fer cerró la venta de ALMA el 28-dic-2026.
export const metadata: Metadata = {
  title: "LLAMAH · Muy pronto",
  description: "Adentro de tu pecho hay una llama. Muy pronto.",
  openGraph: { title: "LLAMAH · Muy pronto", description: "Adentro de tu pecho hay una llama. Muy pronto.", url: "https://conexionteam.app/llamah", siteName: "LLAMAH", locale: "es_CO", type: "website", images: [{ url: "https://conexionteam.app/llamah/og.jpg", width: 1200, height: 630 }] },
  robots: { index: false },
};

export default function LlamahPronto() {
  return (
    <main className={`pronto ${playfair.variable}`}>
      <picture aria-hidden="true">
        <source media="(max-width: 899px)" srcSet="/llamah/vesubio-movil.jpg" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/llamah/vesubio.jpg" alt="" className="pronto-fondo" />
      </picture>
      <div className="pronto-texto">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/llamah/logo-tallado.svg" alt="LLAMAH" className="pronto-logo" />
        <h1>Muy pronto</h1>
        <p>Adentro de tu pecho hay una llama que crece o se desvanece, pero que nunca se apaga.</p>
      </div>
    </main>
  );
}

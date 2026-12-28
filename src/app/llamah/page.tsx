import type { Metadata } from "next";
import { playfair } from "@/lib/fuentes-alma";
import { VideoManifiesto } from "./video-manifiesto";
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
      <VideoManifiesto />
      <div className="pronto-texto">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/llamah/logo-tallado.svg" alt="LLAMAH" className="pronto-logo" />
        <h1>Muy pronto</h1>
        <p>Adentro de tu pecho hay una llama que crece o se desvanece, pero que nunca se apaga.</p>
      </div>
      {/* El manifiesto en texto, para lectores de pantalla. Palabras de Fer: no se reescriben. */}
      <div className="pronto-oculto">
        <p>Esto es para los enamorados y para los que no tanto, para los que creen en el amor y en el fuego que sana, crea y a veces... quema.</p>
        <p>Esto es para los que creen que adentro de su pecho hay una llama que crece o se desvanece, pero que nunca se apaga.</p>
        <p>Esto es para los creadores, para los valientes que han amado y para los que están en ese proceso de soltar y habitarse. Para los que los empuja la familia y para los que su combustible es una vida mejor. Por esos que se atreven a jugar con fuego y transmutarlo. A esos… les presento LLAMAH.</p>
      </div>
    </main>
  );
}

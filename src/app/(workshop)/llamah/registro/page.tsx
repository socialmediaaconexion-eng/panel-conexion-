import Link from "next/link";
import type { Metadata } from "next";
import { REGISTRO as R } from "@/lib/llamah-registro";
import { RegistroForm } from "@/components/workshop/registro-form";
import { Brasas } from "@/components/workshop/brasas";
import { Paso } from "@/components/workshop/paso";
import { registroVisible } from "@/lib/llamah-clase";
import { notFound } from "next/navigation";
import "../registro.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: R.seoTitulo, description: R.seoDescripcion,
  openGraph: { title: R.seoTitulo, description: R.seoDescripcion, url: "https://conexionteam.app/llamah", siteName: "LLAMAH", locale: "es_CO", type: "website", images: [{ url: "https://conexionteam.app/llamah/og.jpg", width: 1200, height: 630 }] },
  robots: { index: false }, // sin indexar hasta el lanzamiento
};

// Una sola acción: dejar el correo. Sin menú, sin precio y sin otras salidas.
export default function RegistroLlamah() {
  if (!registroVisible()) notFound(); // se abre el día del lanzamiento (LLAMAH_REGISTRO=abierto en Vercel)
  return (
    <div className="alma llamah"><div className="lp ws ll ll-reg">
      <Paso evento="workshop_vista" />
      <main>
        <section className="ll-reg-hero">
          <picture className="ll-fondo" aria-hidden="true">
            <source media="(max-width: 899px)" srcSet="/llamah/vesubio-movil.jpg" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/llamah/vesubio.jpg" alt="" fetchPriority="high" />
          </picture>
          <Brasas />
          <div className="ll-reg-texto">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/llamah/logo-tallado.svg" alt="LLAMAH by Conexión" className="ll-reg-logo" />
            <p className="eyebrow">{R.antetitulo}</p>
            <h1 className="lp-h1">{R.titular.antes} <span className="rojo">{R.titular.resaltado}</span></h1>
            <p className="lp-lead">{R.bajada}</p>
          </div>
          <RegistroForm />
        </section>
        <section className="ll-reg-dos">
          <div>
            <h2>{R.verasTitulo}</h2>
            <ul>{R.veras.map((v) => <li key={v}>{v}</li>)}</ul>
          </div>
          <blockquote>{R.manifiesto}</blockquote>
        </section>
        <section className="ll-reg-bio">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/llamah/fer-oficial.jpg" alt="Fernanda Conde" loading="lazy" />
          <p>{R.bio}</p>
        </section>
        <section className="ll-reg-faq">
          {R.faq.map(([q, a]) => <details key={q} className="faq-item"><summary>{q}<span className="faq-mas" aria-hidden="true" /></summary><p>{a}</p></details>)}
          <a href="#registro" className="btn btn-big">{R.boton}</a>
        </section>
      </main>
      <footer className="ll-reg-pie"><p>{R.pie}</p><p>© Conexión · <Link href="/terminos">Términos</Link> · <Link href="/privacidad">Privacidad</Link></p></footer>
    </div></div>
  );
}

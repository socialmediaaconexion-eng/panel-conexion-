import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { registroVisible, videoClase } from "@/lib/llamah-clase";
import { fuenteVideo } from "@/lib/video";
import { ReproductorLlamah } from "@/components/workshop/reproductor-llamah";
import "../registro.css";

export const metadata: Metadata = { title: "Tu clase de 11 minutos | LLAMAH", robots: { index: false } };
export const dynamic = "force-dynamic";

// Página de la clase: llega por el enlace del correo (con el origen de la persona) y termina en Machine Content.
export default function ClaseLlamah() {
  if (!registroVisible()) notFound();
  return (
    <div className="alma llamah"><div className="lp ws ll ll-reg">
      <main className="ll-clase">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/llamah/logo-tallado.svg" alt="LLAMAH by Conexión" className="ll-clase-logo" />
        <h1 className="lp-h1">Tu clase <span className="rojo">de 11 minutos</span></h1>
        <ReproductorLlamah fuente={fuenteVideo(videoClase())} />
        <section className="ll-clase-sigue">
          <h2>¿Quieres seguir?</h2>
          <p>En Machine Content armas tu propio equipo de asistentes para ordenar, editar, revisar y publicar tu contenido, clic por clic.</p>
          <Link href="/llamah/comprar" className="btn btn-big" data-evento="workshop_cta">Quiero Machine Content</Link>
          <small>Necesitas un computador y un plan de pago de Claude, que se paga aparte.</small>
        </section>
      </main>
      <footer className="ll-reg-pie"><p>LLAMAH es un producto educativo independiente de Conexión. No está afiliado a Anthropic, la empresa que crea Claude.</p><p>© Conexión · <Link href="/terminos">Términos</Link> · <Link href="/privacidad">Privacidad</Link></p></footer>
    </div></div>
  );
}

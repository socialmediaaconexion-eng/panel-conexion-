import Link from "next/link";
import type { Metadata } from "next";
import { WORKSHOP, precioTexto, ventaAlmaAbierta, valorBonos, valorReferencia, totalLeccionesOferta } from "@/lib/workshop";
import { CLASE_ALMA as C } from "@/lib/clase-alma";
import { temarioPublico } from "@/lib/cursos";
import { tramoAlma } from "@/lib/precio-alma";
import { VideoClase } from "@/components/workshop/video-clase";
import { VistaUnaVez } from "@/components/workshop/vista";
import { Icono } from "@/components/workshop/icono";

export const revalidate = 60; // el precio cambia por fecha (precio-alma.ts): refresco cada minuto

export const metadata: Metadata = {
  title: C.seoTitulo,
  description: C.seoDescripcion,
  openGraph: { title: C.seoTitulo, description: C.seoDescripcion, url: "https://conexionteam.app/clase-alma", siteName: "Conexión", locale: "es_CO", type: "website" },
  robots: { index: false }, // solo para anuncios: la página que se posiciona es /workshop
};

// Una sola pantalla para anuncios: titular, video y, cuando el video llega al precio, la oferta.
export default async function ClaseAlmaPage() {
  const t = await temarioPublico(WORKSHOP.slug);
  const tramo = tramoAlma();
  // Precio principal en pesos (público de Colombia) y el de dólares para quien paga desde fuera.
  const precio = precioTexto(t?.curso.precio_cop, "COP") ?? precioTexto(t?.curso.precio_usd, "USD");
  const precioFuera = t?.curso.precio_cop ? precioTexto(t?.curso.precio_usd, "USD") : null;
  const abierta = ventaAlmaAbierta();
  const puntos = C.oferta.puntos({ lecciones: totalLeccionesOferta(t?.modulos ?? []) || WORKSHOP.lecciones, bonos: valorBonos() });
  return (
    <div className="lp ws clase">
      <VistaUnaVez evento="workshop_vista" />
      <main className="clase-main">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-alma.png" alt="ALMA by Conexión" className="clase-logo" />
        <p className="clase-pildora"><span aria-hidden="true" />{abierta ? tramo.pildora : WORKSHOP.ventaCerradaTexto}</p>
        <p className="clase-ante">{C.antetitulo}</p>
        <h1 className="clase-h1">{C.titular.antes} <mark>{C.titular.resaltado}</mark> {C.titular.despues}</h1>
        <p className="clase-remate">{C.remate}</p>
        <p className="clase-filtro">{C.filtro}</p>

        <VideoClase src={C.video} poster={C.poster} apareceEn={C.apareceEn} aviso={C.aviso} accion={C.accion} bajo={C.video && <p className="clase-bajo">{C.bajoVideo}</p>}>
          <section className="ws-cuenta clase-cuenta" id="oferta">
            <h2 className="lp-h2">{C.oferta.titulo}</h2>
            <ul className="clase-puntos">
              {puntos.map(([ico, h, p]) => <li key={h}><Icono nombre={ico} tamano={22} /><span><strong>{h}</strong> {p}</span></li>)}
            </ul>
            <p className="clase-ref">Valor de referencia: <s>USD {valorReferencia()}</s><small>Lecciones y plantillas USD {WORKSHOP.valores.taller} + una clínica USD {WORKSHOP.valores.clinica} + bonos USD {valorBonos()}</small></p>
            {precio && <div className="ws-cuenta-precio"><strong>{precio}</strong><span>pago único · {t?.curso.meses_acceso ?? 12} meses de acceso{precioFuera ? ` · ${precioFuera} si pagas desde fuera de Colombia` : ""}</span></div>}
            {abierta
              ? <Link href="/workshop/comprar" className="btn btn-big" data-evento="workshop_cta">{precio ? `Quiero entrar a ALMA por ${precio.replace(" ", " ")}` : WORKSHOP.cta}</Link>
              : <span className="btn btn-big ws-cerrado" aria-disabled="true">Venta cerrada</span>}
            <p className="clase-nota">{tramo.nota}</p>
          </section>
          <ul className="clase-avisos">
            <li><Icono nombre="shield-check" tamano={22} />{C.oferta.garantia}</li>
            <li><Icono nombre="laptop" tamano={22} />{C.oferta.requisitos}</li>
          </ul>
          <div className="faq">
            {C.faq(precio ?? "el precio").map(([q, a]) => (
              <details key={q} className="faq-item"><summary>{q}<span className="faq-mas" aria-hidden="true" /></summary><p>{a}</p></details>
            ))}
          </div>
          <p className="clase-servicio">{C.servicio.pregunta} <Link href={C.servicio.href}>{C.servicio.texto}</Link></p>
        </VideoClase>
      </main>
      <footer className="clase-pie">
        <p>{C.pie}</p>
        <p>© 2026 Conexión · <Link href="/terminos">Términos</Link> · <Link href="/privacidad">Privacidad</Link></p>
      </footer>
    </div>
  );
}

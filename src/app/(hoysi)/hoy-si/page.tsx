import Link from "next/link";
import type { Metadata } from "next";
import { HOYSI } from "@/lib/hoysi";
import { precioTexto, precioNumero } from "@/lib/workshop";
import { temarioPublico } from "@/lib/cursos";
import { configCurso, evento } from "@/lib/cursos-embudo";
import { VideoVenta } from "@/components/workshop/video-venta";
import { CtaFija } from "@/components/workshop/cta-fija";
import { VistaUnaVez } from "@/components/workshop/vista";
import { MarcaCurso } from "@/components/workshop/marca";
import { ListaEsperaForm } from "@/components/workshop/lista-espera-form";
import { unirseEsperaHoySi } from "./actions";

export const revalidate = 300; // precio y estado del curso se leen de la base de datos; se refrescan cada 5 min

const DESCRIPCION = "Taller de cierre de ventas con IA y corazón, por Alex Cuna. En 2 horas sales con tu guion de cierre, tus respuestas a las 5 objeciones de tu negocio y tus mensajes de seguimiento.";
export const metadata: Metadata = {
  title: `${HOYSI.nombre} — Taller de cierre de ventas con IA y corazón · Alex Cuna`,
  description: DESCRIPCION,
  // noindex hasta el lanzamiento (HOYSI.indexar)
  robots: HOYSI.indexar ? undefined : { index: false, follow: false },
  openGraph: { title: `${HOYSI.nombre} — Taller de cierre de ventas con IA y corazón`, description: DESCRIPCION, url: `https://conexionteam.app${HOYSI.ruta}`, siteName: "HOY SÍ by Conexión", locale: "es_CO", type: "website", images: ["/hoysi/vsl-poster.jpg"] },
};

// Lo que falta confirmar se ve marcado en la página (noindex) para que nadie lo publique sin querer.
function ConMarcas({ texto }: { texto: string }) {
  const partes = texto.split(/(\[[^\]]+\])/g);
  return <>{partes.map((p, i) => (p.startsWith("[") ? <mark key={i} className="hs-ph">{p}</mark> : p))}</>;
}

// Foto optimizada (AVIF → WebP → JPG) con srcset. Las versiones viven en public/hoysi/.
function Foto({ base, anchos, alt, className, sizes, ancho, alto, prioridad }: { base: string; anchos: number[]; alt: string; className?: string; sizes: string; ancho: number; alto: number; prioridad?: boolean }) {
  const set = (ext: string) => anchos.map((w) => `/hoysi/${base}-${w}.${ext} ${w}w`).join(", ");
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
      <img src={`/hoysi/${base}-${anchos[0]}.jpg`} srcSet={set("jpg")} sizes={sizes} alt={alt} width={ancho} height={alto} loading={prioridad ? "eager" : "lazy"} decoding="async" />
    </picture>
  );
}

// Estructura VSL, celular primero (igual que ALMA): hero con video → problema → enemigos → Método HOY → lo que te
// llevas → agenda → quién te guía → para quién → precio (o lista de espera) → FAQ → garantía → cierre · CTA fija.
// Sin testimonios, cifras ni urgencia: el único límite que se comunica es el cupo real de la edición en vivo.
export default async function HoySiPage() {
  const cfg = configCurso(HOYSI.slug);
  const t = await temarioPublico(HOYSI.slug);
  const usdN = t?.curso.precio_usd ?? HOYSI.precioBetaUsd;
  const usd = precioTexto(usdN, "USD");
  const cop = precioTexto(t?.curso.precio_cop, "COP");
  const grabado = precioTexto(HOYSI.precioGrabadoUsd, "USD");
  const abierto = cfg.ventaAbierta && Boolean(t);
  const comprar = abierto ? `${HOYSI.ruta}/comprar` : "#espera";
  const cta = abierto ? HOYSI.cta : HOYSI.ctaEspera;
  const ev = evento(cfg, "cta");
  const precioCorto = [usd, cop].filter(Boolean).join(" / ");
  const fecha = HOYSI.fechaEnVivo;

  return (
    <div className="lp ws hs">
      <VistaUnaVez evento={evento(cfg, "vista")} />
      <header className="lp-top">
        <Link href={HOYSI.ruta} aria-label="HOY SÍ, inicio"><MarcaCurso cfg={cfg} className="lp-top-logo" decorativa /></Link>
        <Link href={comprar} className="btn lp-top-cta" data-evento={ev}>{abierto ? "Quiero mi lugar" : "Avísame"}</Link>
      </header>

      <section className="lp-hero hs-hero">
        <p className="eyebrow">{HOYSI.eyebrow}</p>
        <h1 className="lp-h1 hs-h1">{HOYSI.titular.antes} <span className="hs-marca">{HOYSI.titular.resaltado}</span> {HOYSI.titular.despues}</h1>
        <p className="lp-lead">{HOYSI.bajada}</p>
        <div className="vsl-frame lp-video">
          <VideoVenta
            {...HOYSI.video} eventoPlay={evento(cfg, "video_play")} ancla="metodo" logo={null}
            marca={<span className="vsl-logo hs-vsl-logo" aria-hidden="true"><span className="hs-logo-hoy">HOY</span><span className="hs-logo-si">SÍ</span></span>}
            pendiente="El video de Alex llega muy pronto · mira el método"
          />
        </div>
        <p className="muted small">{HOYSI.bajoVideo} · <ConMarcas texto={fecha} /></p>
        <Link href={comprar} className="btn btn-big" data-evento={ev}>{cta}</Link>
        <p className="muted small">{abierto ? `${precioCorto}, pago único · ${HOYSI.cupos} cupos` : `Edición en vivo · ${usd} · ${HOYSI.cupos} cupos · inscripciones muy pronto`}</p>
      </section>

      <section className="lp-sec hs-problema">
        <h2 className="lp-h2">{HOYSI.problema.titulo}</h2>
        <ul className="hs-chats" aria-label="Lo que pasa en tus conversaciones de venta">
          {HOYSI.problema.dolores.map((d) => <li key={d}><span>{d}</span></li>)}
        </ul>
        <p className="ws-remate">{HOYSI.problema.remate}</p>
      </section>

      <section className="lp-sec">
        <div className="hs-noche">
          <p className="eyebrow">El lugar de HOY SÍ</p>
          <h2 className="lp-h2">{HOYSI.enemigos.titulo}</h2>
          <div className="hs-enemigos">
            <div><strong>La venta que presiona</strong><span>Urgencia falsa, culpa y seguimiento que acosa.</span></div>
            <div className="hs-enemigos-medio"><strong>Método HOY</strong><span>Firme para invitar a decidir, suave en el trato.</span></div>
            <div><strong>El “lo pienso” eterno</strong><span>Miedo a molestar, precio rebajado y la venta en el aire.</span></div>
          </div>
          <p>{HOYSI.enemigos.texto}</p>
          <p className="hs-regla">{HOYSI.enemigos.regla}</p>
        </div>
      </section>

      <section className="lp-sec" id="metodo">
        <p className="eyebrow">{HOYSI.metodo.eyebrow} · Conecta · Comprende · Clarifica · Concreta</p>
        <h2 className="lp-h2">{HOYSI.metodo.titulo}</h2>
        <ol className="hs-metodo">
          {HOYSI.metodo.pasos.map(([c, de, humano, ia], i) => (
            <li key={c}>
              <span className="hs-c" aria-hidden="true">{i + 1}</span>
              <div>
                <h3>{c} <small>· {de}</small></h3>
                <p>{humano}</p>
                <p className="hs-ia"><b>Con IA:</b> {ia}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="hs-foto-frase">
          <Foto base="alex-casa" anchos={[480, 670]} alt="Alex Cuna en casa, preparando un asado" className="hs-foto" sizes="(max-width: 640px) 46vw, 300px" ancho={670} alto={838} />
          <p>{HOYSI.metodo.cierre}<span>{HOYSI.lema}</span></p>
        </div>
      </section>

      <section className="lp-sec">
        <p className="eyebrow">Lo que te llevas</p>
        <h2 className="lp-h2">Sales del taller con tus piezas hechas</h2>
        <ul className="ws-checks">{HOYSI.teLlevas.map((x) => <li key={x}>{x}</li>)}</ul>
      </section>

      <section className="lp-sec" id="agenda">
        <p className="eyebrow">Agenda · {HOYSI.duracion}</p>
        <h2 className="lp-h2">Cada bloque termina con algo tuyo construido</h2>
        <ol className="hs-agenda">
          {HOYSI.agenda.map((a) => (
            <li key={a.titulo}>
              <span className="hs-tiempo">{a.tiempo}</span>
              <div>
                <strong>{a.titulo}</strong>
                <p>{a.texto}</p>
                <span className="hs-sale">Sales con: {a.sale}</span>
              </div>
            </li>
          ))}
        </ol>
        <Link href={comprar} className="btn btn-big" data-evento={ev}>{cta}</Link>
      </section>

      <section className="lp-sec" id="alex">
        <p className="eyebrow">{HOYSI.guia.titulo}</p>
        <div className="ws-guia hs-guia">
          <Foto base="alex-retrato" anchos={[480, 800, 1200]} alt="Retrato de Alex Cuna" className="hs-foto" sizes="(max-width: 640px) 92vw, 260px" ancho={1200} alto={1500} />
          <div>
            {HOYSI.guia.parrafos.map((p) => <p key={p}><ConMarcas texto={p} /></p>)}
            <strong>{HOYSI.guia.firma}</strong>
          </div>
        </div>
      </section>

      <section className="lp-sec" id="para-quien">
        <p className="eyebrow">¿Es para ti?</p>
        <h2 className="lp-h2">Para quién es y para quién no</h2>
        <div className="ws-quien">
          <div className="ws-si"><h3>Para quién es</h3><ul>{HOYSI.paraQuien.map((x) => <li key={x}>{x}</li>)}</ul></div>
          <div className="ws-no"><h3>Para quién no es</h3><ul>{HOYSI.noEsPara.map((x) => <li key={x}>{x}</li>)}</ul></div>
        </div>
      </section>

      <section className="lp-sec" id="precio">
        <p className="eyebrow">Precio</p>
        <div className="plan plan-main ws-precio hs-precio">
          <span className="plan-tag">Edición en vivo · primera edición</span>
          <div className="ws-precios">
            <div><div className="plan-precio"><small>USD</small>{precioNumero(usdN)}</div><p className="plan-nota">Pago único, con tarjeta, desde cualquier país.</p></div>
            {cop && <div><div className="plan-precio"><small>COP</small>{precioNumero(t?.curso.precio_cop)}</div><p className="plan-nota">Colombia · {HOYSI.notaCop}. PSE, Nequi o tarjeta.</p></div>}
          </div>
          <p className="plan-nota">{HOYSI.notaBeta({ grabado })}</p>
          <p className="hs-dato">Fecha: <ConMarcas texto={fecha} /> · {HOYSI.cupos} cupos</p>
          <strong>Incluye:</strong>
          <ul>{HOYSI.incluye({ cupos: HOYSI.cupos }).map((x) => <li key={x}>{x}</li>)}</ul>
          <p className="ws-garantia">{HOYSI.garantia}</p>
          {abierto ? (
            <div className="ws-botones">
              {cop && <Link href={`${HOYSI.ruta}/comprar?moneda=COP`} className="btn btn-big" data-evento={ev}>{HOYSI.botonCop}</Link>}
              <Link href={`${HOYSI.ruta}/comprar?moneda=USD`} className={`btn btn-big${cop ? " ws-btn-usd" : ""}`} data-evento={ev}>{HOYSI.botonUsd}</Link>
            </div>
          ) : (
            <div className="ws-botones">
              <button type="button" className="btn btn-big hs-pronto" disabled aria-disabled="true">Próximamente</button>
            </div>
          )}
        </div>

        {!abierto && (
          <div className="hs-espera-caja" id="espera">
            <h3>{HOYSI.espera.titulo}</h3>
            <p className="muted">{HOYSI.espera.texto}</p>
            <ListaEsperaForm accion={unirseEsperaHoySi} boton={HOYSI.ctaEspera} />
          </div>
        )}
      </section>

      <section className="lp-sec" id="preguntas">
        <p className="eyebrow">Preguntas frecuentes</p>
        <h2 className="lp-h2">Lo que más nos preguntan</h2>
        <div className="faq">
          {HOYSI.faq({ usd, fecha, cupos: HOYSI.cupos }).map(([q, a]) => (
            <details key={q} className="faq-item"><summary>{q}<span className="faq-mas" aria-hidden="true" /></summary><p><ConMarcas texto={a} /></p></details>
          ))}
        </div>
      </section>

      <section className="lp-sec" id="garantia">
        <div className="hs-garantia">
          <span className="hs-sello" aria-hidden="true">3<small>días</small></span>
          <div>
            <h2>Garantía de 3 días</h2>
            <p>Si en los 3 días siguientes a tu compra sientes que HOY SÍ no es para ti, escríbenos y te devolvemos el 100 % de lo que pagaste. Sin letra pequeña y sin “garantía de resultados”: lo que sí te garantizamos es que sales con tus piezas hechas.</p>
          </div>
        </div>
      </section>

      <section className="lp-final">
        <h2 className="lp-h2 hs-lema">{HOYSI.cierre.titulo}</h2>
        <p className="lp-sub">{HOYSI.cierre.texto}</p>
        <Link href={comprar} className="btn btn-big" data-evento={ev}>{cta}</Link>
        <p className="muted small">{abierto ? precioCorto : "Inscripciones muy pronto"}</p>
        <p className="muted small">¿Ya compraste? <Link href={`/curso/login?curso=${HOYSI.slug}`}>Entra a tu curso</Link></p>
      </section>

      <footer className="lp-foot">
        <MarcaCurso cfg={cfg} className="hs-foot-logo" decorativa />
        <span>Por Alex Cuna · <span className="hs-by">by <b>Conexión</b></span></span>
        <p className="lp-descargo">{HOYSI.pie}</p>
        <div className="lp-legal"><Link href="/terminos">Términos</Link><Link href="/privacidad">Privacidad</Link></div>
      </footer>

      <CtaFija href={comprar} texto={abierto ? `${HOYSI.ctaFija} · ${usd}` : "HOY SÍ · inscripciones muy pronto"} boton={abierto ? "Quiero entrar" : "Avísame"} evento={ev} />
    </div>
  );
}

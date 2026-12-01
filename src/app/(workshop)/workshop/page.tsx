import Link from "next/link";
import type { Metadata } from "next";
import { WORKSHOP, precioTexto, precioNumero, ventaAlmaAbierta, valorBonos } from "@/lib/workshop";
import { temarioPublico } from "@/lib/cursos";
import { VideoVenta } from "@/components/workshop/video-venta";
import { CtaFija } from "@/components/workshop/cta-fija";
import { VistaUnaVez } from "@/components/workshop/vista";

export const revalidate = 300; // el temario y el precio se leen de la base de datos; se refrescan cada 5 min

const DESCRIPCION = WORKSHOP.descripcion;
export const metadata: Metadata = {
  title: `${WORKSHOP.marca} — Dale ALMA a tu negocio con IA`,
  description: DESCRIPCION,
  alternates: { canonical: "https://conexionteam.app/workshop" },
  openGraph: { title: `${WORKSHOP.marca} — Dale ALMA a tu negocio con IA`, description: DESCRIPCION, url: "https://conexionteam.app/workshop", siteName: "Conexión", locale: "es_CO", type: "website" },
};

// Estructura VSL, celular primero: hero con video → problema → solución A·L·M·A → lo que te llevas → módulos (BD + ajustes
// de la oferta) → quién te guía → para quién → bonos → precio (aviso de cierre y costo de empezar) → implementación por
// Conexión → FAQ → cierre · CTA fija. Sin testimonios, cupos ni contador: el cierre es una fecha fija (31-dic-2026).
export default async function WorkshopPage() {
  const t = await temarioPublico(WORKSHOP.slug);
  // Todos los módulos (Bienvenida y Cierre incluidos) con los ajustes de la oferta del 1-dic-2026 (WORKSHOP.temarioOferta).
  const modulos = (t?.modulos ?? []).map((m) => {
    const ajuste = WORKSHOP.temarioOferta[m.orden];
    const titulos = m.lecciones.map((l) => l.titulo.trim().toLowerCase());
    const nuevas = (ajuste?.leccionesNuevas ?? []).filter((x) => !titulos.includes(x.trim().toLowerCase()));
    return { ...m, descripcion: ajuste?.descripcion ?? m.descripcion, nLecciones: m.lecciones.length + nuevas.length };
  });
  const numerados = modulos.filter((m) => m.numerado).length;
  const nLecciones = modulos.reduce((n, m) => n + m.nLecciones, 0) || WORKSHOP.lecciones;
  const meses = t?.curso.meses_acceso ?? null;
  const cop = precioTexto(t?.curso.precio_cop, "COP");
  const usd = precioTexto(t?.curso.precio_usd, "USD");
  const abierta = ventaAlmaAbierta();
  const aviso = abierta ? WORKSHOP.avisoCierre : WORKSHOP.ventaCerradaTexto;
  const comprar = "/workshop/comprar";
  const precioCorto = [usd, cop].filter(Boolean).join(" / ");
  const H = () => <>{WORKSHOP.titular.antes} <span className="rojo">{WORKSHOP.titular.resaltado}</span> {WORKSHOP.titular.despues}</>;
  // Botón de compra: después del 31-dic-2026 (23:59 hora Colombia) dice «Venta cerrada» y no lleva a pagar.
  const Comprar = ({ href = comprar, texto = WORKSHOP.cta, clase = "btn btn-big" }: { href?: string; texto?: string; clase?: string }) =>
    abierta
      ? <Link href={href} className={clase} data-evento="workshop_cta">{texto}</Link>
      : <span className={`${clase} ws-cerrado`} aria-disabled="true">Venta cerrada</span>;

  return (
    <div className="lp ws">
      <VistaUnaVez evento="workshop_vista" />
      <header className="lp-top">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-alma.png" alt="ALMA by Conexión" className="lp-top-logo" />
        <Comprar texto="Entrar a ALMA" clase="btn lp-top-cta" />
      </header>

      <section className="lp-hero">
        <p className="eyebrow">{WORKSHOP.eyebrow}</p>
        <h1 className="lp-h1"><H /></h1>
        <p className="lp-lead">{WORKSHOP.bajada}</p>
        <div className="vsl-frame lp-video">
          <VideoVenta {...WORKSHOP.video} />
        </div>
        <p className="muted small">{WORKSHOP.bajoVideo(nLecciones)}</p>
        <Comprar />
        {precioCorto && <p className="muted small">{precioCorto}, pago único</p>}
        <p className="ws-aviso-cierre">{aviso}</p>
      </section>

      <section className="lp-sec ws-problema">
        <h2 className="lp-h2">{WORKSHOP.problema.titulo}</h2>
        {WORKSHOP.problema.parrafos.map((p, i) => <p key={i} className={i === WORKSHOP.problema.parrafos.length - 1 ? "ws-remate" : "lp-sub"}>{p}</p>)}
      </section>

      <section className="lp-sec" id="aprenderas">
        <p className="eyebrow">{WORKSHOP.siglas}</p>
        <h2 className="lp-h2">{WORKSHOP.solucion.titulo}</h2>
        <ul className="ws-letras">
          {WORKSHOP.solucion.letras.map(([l, de, txt], i) => (
            <li key={i}><span className="ws-letra">{l}</span><div><strong>{l} {de}</strong><p>{txt}</p></div></li>
          ))}
        </ul>
        <p className="lp-sub">{WORKSHOP.solucion.cierre}</p>
      </section>

      <section className="lp-sec">
        <p className="eyebrow">Lo que te llevas</p>
        <h2 className="lp-h2">Al terminar, tienes esto construido</h2>
        <ul className="ws-checks">{WORKSHOP.teLlevas.map((x) => <li key={x}>{x}</li>)}</ul>
      </section>

      {modulos.length > 0 && (
        <section className="lp-sec" id="modulos">
          <p className="eyebrow">Módulos</p>
          <h2 className="lp-h2">{numerados} módulos en orden</h2>
          <ol className="ws-modulos">
            {modulos.map((m) => (
              <li key={m.id} className={m.numerado ? undefined : "ws-mod-extra"}>
                <span className="ws-num" aria-hidden={!m.numerado}>{m.numerado ? modulos.filter((x) => x.numerado && x.orden <= m.orden).length : "·"}</span>
                <div>
                  <strong>{m.letra && <span className="ws-letra-mini" aria-label={`Letra ${m.letra} de ALMA`}>{m.letra}</span>}{m.titulo}</strong>
                  {m.descripcion && <p>{m.descripcion}</p>}
                  {m.nLecciones > 0 && <span className="muted small">{m.nLecciones} {m.nLecciones === 1 ? "lección" : "lecciones"}</span>}
                </div>
              </li>
            ))}
          </ol>
          <p className="lp-sub">{nLecciones} lecciones cortas, unas 2 h 45 en total. Cada módulo termina con algo tuyo construido.</p>
          <Comprar />
        </section>
      )}

      <section className="lp-sec">
        <p className="eyebrow">{WORKSHOP.guia.titulo}</p>
        <div className="ws-guia">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/vsl-horizontal-poster.jpg" alt="Fernanda Conde" />
          <div><p>{WORKSHOP.guia.texto}</p><strong>{WORKSHOP.guia.firma}</strong></div>
        </div>
      </section>

      <section className="lp-sec" id="para-quien">
        <p className="eyebrow">¿Es para ti?</p>
        <h2 className="lp-h2">Para quién es y para quién no</h2>
        <div className="ws-quien">
          <div className="ws-si"><h3>Para quién es</h3><ul>{WORKSHOP.paraQuien.map((x) => <li key={x}>{x}</li>)}</ul></div>
          <div className="ws-no"><h3>Para quién no es</h3><ul>{WORKSHOP.noEsPara.map((x) => <li key={x}>{x}</li>)}</ul></div>
        </div>
      </section>

      <section className="lp-sec" id="bonos">
        <p className="eyebrow">Bonos</p>
        <h2 className="lp-h2">Además, te llevas 3 bonos</h2>
        <ul className="ws-aprende ws-bonos">
          {WORKSHOP.bonos.map((b) => (
            <li key={b.titulo}>
              <span className="ws-bono-valor">Valor USD {b.valorUsd}</span>
              <h3>{b.titulo}</h3>
              <p>{b.texto}</p>
              {b.enlace && <a href={b.enlace.href} target="_blank" rel="noopener noreferrer" className="ws-bono-link">{b.enlace.texto}</a>}
            </li>
          ))}
        </ul>
        <p className="ws-bonos-total">Valor de los bonos: <strong>USD {valorBonos()}</strong></p>
      </section>

      <section className="lp-sec" id="precio">
        <p className="eyebrow">Precio</p>
        <p className="ws-aviso-cierre">{aviso}</p>
        <div className="plan plan-main ws-precio">
          <span className="plan-tag">ALMA · pago único</span>
          <div className="ws-precios">
            {cop && <div><div className="plan-precio"><small>COP</small>{precioNumero(t?.curso.precio_cop)}</div><p className="plan-nota">Colombia · {WORKSHOP.notaCop}. PSE, Nequi o tarjeta.</p></div>}
            {usd && <div><div className="plan-precio"><small>USD</small>{precioNumero(t?.curso.precio_usd)}</div><p className="plan-nota">{WORKSHOP.notaUsd}</p></div>}
          </div>
          <strong>Incluye:</strong>
          <ul>{WORKSHOP.incluye({ lecciones: nLecciones, meses }).map((x) => <li key={x}>{x}</li>)}</ul>
          <p className="ws-garantia">{WORKSHOP.garantia}</p>
          <div className="ws-botones">
            {cop && <Comprar href={`${comprar}?moneda=COP`} texto={WORKSHOP.botonCop} />}
            {usd && <Comprar href={`${comprar}?moneda=USD`} texto={WORKSHOP.botonUsd} clase="btn btn-big ws-btn-usd" />}
          </div>
        </div>
        <div className="ws-costos">
          <h3>{WORKSHOP.costoEmpezar.total}</h3>
          <ul>
            {usd && <li><strong>ALMA</strong><span>{usd}</span><small>Pago único.</small></li>}
            {WORKSHOP.costoEmpezar.otros.map(([q, cuanto, nota]) => <li key={q}><strong>{q}</strong><span>{cuanto}</span><small>{nota}</small></li>)}
          </ul>
        </div>
      </section>

      <section className="lp-sec" id="implementacion">
        <div className="ws-servicio">
          <h2 className="lp-h2">{WORKSHOP.servicio.titulo}</h2>
          <p>{WORKSHOP.servicio.texto}</p>
          <Link href={WORKSHOP.servicio.href} className="btn btn-big ws-btn-servicio">{WORKSHOP.servicio.cta}</Link>
        </div>
      </section>

      <section className="lp-sec" id="preguntas">
        <p className="eyebrow">Preguntas frecuentes</p>
        <h2 className="lp-h2">Lo que más nos preguntan</h2>
        <div className="faq">
          {WORKSHOP.faq({ usd, lecciones: nLecciones, meses }).map(([q, a, enlace]) => (
            <details key={q} className="faq-item"><summary>{q}<span className="faq-mas" aria-hidden="true" /></summary><p>{a}{enlace && <> <Link href={enlace.href}>{enlace.texto}</Link></>}</p></details>
          ))}
        </div>
      </section>

      <section className="lp-final">
        <h2 className="lp-h2">{WORKSHOP.cierre.titulo}</h2>
        <p className="lp-sub">{WORKSHOP.cierre.texto}</p>
        <Comprar />
        {precioCorto && <p className="muted small">{precioCorto} · {aviso}</p>}
        <p className="muted small">¿Ya compraste? <Link href="/curso/login">Entra a tu curso</Link></p>
      </section>

      <footer className="lp-foot">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-alma.png" alt="" />
        <span>© Conexión · {WORKSHOP.marca}</span>
        <p className="lp-descargo">{WORKSHOP.pie}</p>
        <div className="lp-legal"><Link href="/terminos">Términos</Link><Link href="/privacidad">Privacidad</Link></div>
      </footer>

      {abierta && <CtaFija href={comprar} texto={precioCorto ? `${WORKSHOP.ctaFija} · ${usd ?? cop}` : WORKSHOP.ctaFija} boton="Entrar" />}
    </div>
  );
}

import Link from "next/link";
import type { Metadata } from "next";
import { WORKSHOP, precioTexto, ventaAlmaAbierta, valorBonos, valorReferencia, leccionesConOferta } from "@/lib/workshop";
import { avisoPrecioAlma } from "@/lib/precio-alma";
import { temarioPublico } from "@/lib/cursos";
import { tramoAlma } from "@/lib/precio-alma";
import { VideoVenta } from "@/components/workshop/video-venta";
import { CtaFija } from "@/components/workshop/cta-fija";
import { VistaUnaVez } from "@/components/workshop/vista";
import { Icono } from "@/components/workshop/icono";

export const revalidate = 60; // el temario y el precio (por fecha, precio-alma.ts) se refrescan cada minuto

const DESCRIPCION = WORKSHOP.descripcion;
export const metadata: Metadata = {
  title: `${WORKSHOP.marca} — Dale ALMA a tu negocio con IA`,
  description: DESCRIPCION,
  alternates: { canonical: "https://conexionteam.app/workshop" },
  openGraph: { title: `${WORKSHOP.marca} — Dale ALMA a tu negocio con IA`, description: DESCRIPCION, url: "https://conexionteam.app/workshop", siteName: "Conexión", locale: "es_CO", type: "website" },
};

// Copy final aprobado por Fer el 1-dic-2026, celular primero (S1 a S13 del documento):
// promesa con video → para quién → qué vas a lograr → cómo funciona (computador + A·L·M·A + módulos) → lo que recibes
// → bonos → quién te guía → la cuenta (precio) → garantía → preguntas → urgencia real → llamado → Conexión te lo implementa.
// Sin testimonios, cupos ni contador: el cierre es una fecha fija (31-dic-2026, 23:59 hora Colombia).
export default async function WorkshopPage() {
  const t = await temarioPublico(WORKSHOP.slug);
  // Todos los módulos (Bienvenida y Cierre incluidos). El número de lecciones sale de la base con los ajustes de la oferta
  // (WORKSHOP.temarioOferta: la lección de pasarela se suma si falta); los textos de la tabla salen del copy final.
  const modulos = (t?.modulos ?? []).map((m) => {
    const ajuste = WORKSHOP.temarioOferta[m.orden];
    const copy = WORKSHOP.modulosLanding[m.orden];
    return {
      id: m.id, orden: m.orden, numerado: m.numerado, letra: m.letra,
      titulo: copy?.titulo ?? ajuste?.titulo ?? m.titulo,
      icono: copy?.icono ?? ("book-open" as const),
      minutos: copy?.minutos ?? null,
      haces: copy?.haces ?? ajuste?.descripcion ?? m.descripcion,
      salesCon: copy?.salesCon ?? ajuste?.entregable ?? m.entregable,
      nLecciones: leccionesConOferta(m),
    };
  });
  const nLecciones = modulos.reduce((n, m) => n + m.nLecciones, 0) || WORKSHOP.lecciones;
  const meses = t?.curso.meses_acceso ?? null;
  const usd = precioTexto(t?.curso.precio_usd, "USD");
  const cop = precioTexto(t?.curso.precio_cop, "COP");
  const precio = usd ?? cop;
  const bonos = valorBonos();
  const referencia = valorReferencia();
  const abierta = ventaAlmaAbierta();
  const aviso = avisoPrecioAlma();
  const comprar = "/workshop/comprar";
  const H = () => <>{WORKSHOP.titular.antes} <span className="rojo">{WORKSHOP.titular.resaltado}</span> {WORKSHOP.titular.despues}</>;
  // Botón de compra: después del 31-dic-2026 (23:59 hora Colombia) dice «Venta cerrada» y no lleva a pagar.
  const Comprar = ({ texto = WORKSHOP.cta, clase = "btn btn-big" }: { texto?: string; clase?: string }) =>
    abierta
      ? <Link href={comprar} className={clase} data-evento="workshop_cta">{texto}</Link>
      : <span className={`${clase} ws-cerrado`} aria-disabled="true">Venta cerrada</span>;
  let numero = 0;

  return (
    <div className="lp ws">
      <VistaUnaVez evento="workshop_vista" />
      <header className="lp-top">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-alma.png" alt="ALMA by Conexión" className="lp-top-logo" />
        <Comprar texto="Entrar a ALMA" clase="btn lp-top-cta" />
      </header>

      {/* S1 · Promesa */}
      <section className="lp-hero">
        <p className="eyebrow">{WORKSHOP.eyebrow}</p>
        <h1 className="lp-h1"><H /></h1>
        <p className="lp-lead">{WORKSHOP.bajada}</p>
        <div className="vsl-frame lp-video">
          <VideoVenta {...WORKSHOP.video} />
        </div>
        <ul className="ws-datos">
          {WORKSHOP.bajoVideo.map(([ico, txt]) => (
            <li key={ico}><span className="ws-ico ws-ico-sm"><Icono nombre={ico} tamano={18} /></span>{txt ?? `${nLecciones} lecciones cortas`}</li>
          ))}
        </ul>
        <p className="ws-requisito"><Icono nombre="laptop" tamano={18} />{WORKSHOP.requisito}</p>
        <Comprar />
        <p className="ws-fecha"><Icono nombre="calendar" tamano={16} />
          {abierta ? (precio ? `${tramoAlma().etiqueta}: ${precio}.` : tramoAlma().etiqueta) : WORKSHOP.ventaCerradaTexto}
        </p>
      </section>

      {/* S2 · Para quién es */}
      <section className="lp-sec" id="para-quien">
        <h2 className="lp-h2 ws-h2-ancho">{WORKSHOP.paraQuien.titulo}</h2>
        {WORKSHOP.paraQuien.parrafos.map((p, i) => <p key={i} className={i === WORKSHOP.paraQuien.parrafos.length - 1 ? "ws-remate" : "lp-sub"}>{p}</p>)}
        <div className="ws-quien">
          <div className="ws-si">
            <h3>ALMA es para ti si…</h3>
            <ul>{WORKSHOP.paraQuien.si.map((x) => <li key={x}><Icono nombre="check-circle-2" tamano={20} />{x}</li>)}</ul>
          </div>
          <div className="ws-no">
            <h3>No es para ti si…</h3>
            <ul>{WORKSHOP.paraQuien.no.map((x) => <li key={x}><Icono nombre="x-circle" tamano={20} />{x}</li>)}</ul>
          </div>
        </div>
      </section>

      {/* S3 · Qué vas a lograr */}
      <section className="lp-sec" id="lograr">
        <p className="eyebrow">Qué vas a lograr</p>
        <h2 className="lp-h2">{WORKSHOP.logras.titulo}</h2>
        <ul className="ws-tarjetas ws-tarjetas-3">
          {WORKSHOP.logras.tarjetas.map(([ico, h, p]) => (
            <li key={h}><span className="ws-ico"><Icono nombre={ico} /></span><h3>{h}</h3><p>{p}</p></li>
          ))}
        </ul>
        <p className="lp-sub ws-ademas"><strong>Además:</strong> {WORKSHOP.logras.ademas}</p>
        <Comprar />
      </section>

      {/* S4 · Cómo funciona */}
      <section className="lp-sec" id="como-funciona">
        <p className="eyebrow">Cómo funciona</p>
        <h2 className="lp-h2 ws-h2-ancho">{WORKSHOP.comoFunciona.titulo}</h2>
        <ul className="ws-tarjetas ws-tarjetas-3">
          {WORKSHOP.comoFunciona.tarjetas.map(([ico, h, p]) => (
            <li key={h}><span className="ws-ico"><Icono nombre={ico} /></span><h3>{h}</h3><p>{p}</p></li>
          ))}
        </ul>
        <p className="ws-nota"><Icono nombre="gauge" tamano={18} />{WORKSHOP.comoFunciona.nota}</p>

        <h3 className="ws-h3" id="aprenderas">{WORKSHOP.comoFunciona.subtitulo}</h3>
        <ul className="ws-alma">
          {WORKSHOP.comoFunciona.letras.map(([l, de, txt], i) => (
            <li key={i}><span className="ws-alma-letra" aria-hidden="true">{l}</span><strong><span className="sr-only">{l} </span>{de}</strong><p>{txt}</p></li>
          ))}
        </ul>
        <p className="lp-sub">{WORKSHOP.comoFunciona.orden}</p>

        {modulos.length > 0 && (
          <ol className="ws-modulos ws-modulos-v2" id="modulos">
            {modulos.map((m) => {
              if (m.numerado) numero += 1;
              const detalle = [m.nLecciones > 1 ? `${m.nLecciones} lecciones` : null, m.minutos ? `${m.minutos} min` : null].filter(Boolean).join(", ");
              return (
                <li key={m.id} className={m.numerado ? undefined : "ws-mod-extra"}>
                  <span className="ws-ico"><Icono nombre={m.icono} /></span>
                  <div>
                    <strong>{m.numerado ? `${numero} · ` : ""}{m.titulo}{detalle && <span className="ws-mod-detalle"> ({detalle})</span>}</strong>
                    {m.haces && <p>{m.haces}</p>}
                    {m.salesCon && <p className="ws-sales"><span>Sales con:</span> {m.salesCon}</p>}
                  </div>
                </li>
              );
            })}
          </ol>
        )}
        <p className="ws-rapidez"><Icono nombre="zap" tamano={20} /><strong>{WORKSHOP.comoFunciona.rapidez}</strong></p>
        <Comprar />
      </section>

      {/* S5 · Lo que recibes */}
      <section className="lp-sec" id="recibes">
        <p className="eyebrow">Lo que recibes</p>
        <h2 className="lp-h2">Todo lo que recibes</h2>
        <ul className="ws-tarjetas ws-tarjetas-chicas">
          {WORKSHOP.recibes.map(([ico, h, p]) => (
            <li key={ico + (h ?? "")}><span className="ws-ico"><Icono nombre={ico} /></span><h3>{h ?? `${nLecciones} lecciones cortas`}</h3><p>{p}</p></li>
          ))}
        </ul>
      </section>

      {/* S6 · Bonos (sin el botón público «Hacer el test») */}
      <section className="lp-sec" id="bonos">
        <p className="eyebrow">Bonos</p>
        <h2 className="lp-h2">Y además, 3 bonos por USD {bonos}</h2>
        <ul className="ws-tarjetas ws-bonos-v2">
          {WORKSHOP.bonos.map((b, i) => (
            <li key={b.titulo}>
              <span className="ws-bono-regalo"><Icono nombre="gift" tamano={18} /></span>
              <span className="ws-ico ws-ico-lg"><Icono nombre={b.icono} tamano={28} /></span>
              <p className="ws-bono-num">Bono {i + 1}</p>
              <h3>{b.titulo}</h3>
              <p className="ws-bono-precio">Valor: USD {b.valorUsd}</p>
              <p>{b.texto}</p>
              {b.detalle && <p>{b.detalle}</p>}
            </li>
          ))}
        </ul>
      </section>

      {/* S7 · Quién te guía */}
      <section className="lp-sec" id="guia">
        <p className="eyebrow ws-eyebrow-ico"><Icono nombre="user-round" tamano={16} />{WORKSHOP.guia.titulo}</p>
        <div className="ws-guia">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/vsl-horizontal-poster.jpg" alt="Fernanda Conde" />
          <div>{WORKSHOP.guia.parrafos.map((p, i) => <p key={i}>{p}</p>)}<strong>{WORKSHOP.guia.firma}</strong></div>
        </div>
      </section>

      {/* S8 · La cuenta */}
      <section className="lp-sec" id="precio">
        <div className="ws-cuenta">
          <p className="ws-cuenta-eyebrow">Precio</p>
          <h2 className="lp-h2">{WORKSHOP.cuenta.titulo}</h2>
          <table className="ws-cuenta-tabla">
            <tbody>
              <tr><th scope="row">Taller ALMA: {nLecciones} lecciones y plantillas</th><td>USD {WORKSHOP.valores.taller}</td></tr>
              <tr><th scope="row">Clínica en vivo (cada mes)</th><td>USD {WORKSHOP.valores.clinica}</td></tr>
              {WORKSHOP.bonos.map((b, i) => <tr key={b.titulo}><th scope="row">Bono {i + 1} · {b.titulo}</th><td>USD {b.valorUsd}</td></tr>)}
              <tr className="ws-cuenta-ref"><th scope="row">Valor de referencia</th><td><s>USD {referencia}</s></td></tr>
            </tbody>
          </table>
          {precio && (
            <div className="ws-cuenta-precio">
              <span>{tramoAlma().etiqueta}</span>
              <strong>{precio}</strong>
              <span>pago único</span>
            </div>
          )}
          <Comprar texto={precio ? `Quiero entrar a ALMA por ${precio}` : WORKSHOP.cta} />
        </div>
        <div className="ws-cuenta-notas">
          <p><span className="ws-ico ws-ico-sm"><Icono nombre="receipt" tamano={18} /></span><span><strong>{WORKSHOP.cuenta.empezar()}</strong> {WORKSHOP.cuenta.empezarDetalle(precio ?? "El precio")}</span></p>
          <p><span className="ws-ico ws-ico-sm"><Icono nombre="scale" tamano={18} /></span><span>{WORKSHOP.cuenta.comparacion}</span></p>
        </div>
      </section>

      {/* S9 · Garantía */}
      <section className="lp-sec" id="garantia">
        <div className="ws-garantia-v2">
          <div className="ws-sello" aria-hidden="true"><Icono nombre="shield-check" tamano={34} /><span>3 días</span></div>
          <div>
            <h2 className="lp-h2">{WORKSHOP.garantiaLanding.titulo}</h2>
            {WORKSHOP.garantiaLanding.parrafos.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </div>
      </section>

      {/* S10 · Preguntas frecuentes */}
      <section className="lp-sec" id="preguntas">
        <p className="eyebrow">Preguntas frecuentes</p>
        <h2 className="lp-h2">Lo que más nos preguntan</h2>
        <div className="faq">
          {WORKSHOP.faq({ usd: precio, lecciones: nLecciones, meses }).map(([q, a, enlace]) => (
            <details key={q} className="faq-item">
              <summary><span className="ws-faq-q"><Icono nombre="help-circle" tamano={20} />{q}</span><span className="faq-mas" aria-hidden="true" /></summary>
              <div className="ws-faq-a">
                {Array.isArray(a) ? <ul>{a.map((x) => <li key={x}>{x}</li>)}</ul> : <p>{a}</p>}
                {enlace && <p><Link href={enlace.href}>{enlace.texto}</Link></p>}
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* S11 · Fechas reales del precio (desde el 1-ene no se muestra: queda el precio regular) */}
      {aviso && (
        <section className="lp-sec" id="cierre-venta">
          <div className="ws-urgencia">
            <span className="ws-ico"><Icono nombre="calendar" /></span>
            <p><strong>{aviso.titulo}</strong> {aviso.texto}</p>
          </div>
        </section>
      )}

      {/* S12 · Llamado a la acción */}
      <section className="lp-final">
        <h2 className="lp-h2">{WORKSHOP.cierre.titulo}</h2>
        <p className="lp-sub">{WORKSHOP.cierre.texto(nLecciones)}</p>
        <Comprar />
        <p className="muted small">{[precio ? `Pago único de ${precio}` : "Pago único", "Garantía de 3 días", `${meses ?? 12} meses de acceso`].join(" · ")}</p>
        <p className="muted small">¿Ya compraste? <Link href="/curso/login">Entra a tu curso</Link></p>
      </section>

      {/* S13 · Salida a servicio */}
      <section className="lp-sec" id="implementacion">
        <div className="ws-servicio-v2">
          <span className="ws-ico ws-ico-lg"><Icono nombre="handshake" tamano={28} /></span>
          <h2 className="lp-h2">{WORKSHOP.servicio.titulo}</h2>
          <p>{WORKSHOP.servicio.texto}</p>
          <Link href={WORKSHOP.servicio.href} className="btn ws-btn-sec">{WORKSHOP.servicio.cta}</Link>
        </div>
      </section>

      <footer className="lp-foot">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-alma.png" alt="" />
        <span>© Conexión · {WORKSHOP.marca}</span>
        <p className="lp-descargo">{WORKSHOP.pie}</p>
        <div className="lp-legal"><Link href="/terminos">Términos</Link><Link href="/privacidad">Privacidad</Link></div>
      </footer>

      {abierta && <CtaFija href={comprar} texto={precio ? `${WORKSHOP.ctaFija} · ${precio}` : WORKSHOP.ctaFija} boton="Entrar" />}
    </div>
  );
}

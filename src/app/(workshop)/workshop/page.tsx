import Link from "next/link";
import type { Metadata } from "next";
import { WORKSHOP, precioTexto, ventaAlmaAbierta, valorBonos, valorReferencia, leccionesConOferta } from "@/lib/workshop";
import { temarioPublico } from "@/lib/cursos";
import { VideoVenta } from "@/components/workshop/video-venta";
import { CtaFija } from "@/components/workshop/cta-fija";
import { VistaUnaVez } from "@/components/workshop/vista";
import { Icono } from "@/components/workshop/icono";
import { SITIO, ID, ORGANIZACION, FERNANDA, SITIO_WEB, textoRespuesta, jsonLd } from "@/lib/seo";

export const revalidate = 300; // el temario y el precio se leen de la base de datos; se refrescan cada 5 min

// SEO (5-dic-2026): title ≤ 60 y description ≤ 155 caracteres, con lo que busca este público
// («curso de marketing con IA», «curso de Claude en español», «agentes de IA para marketing», «página de ventas»).
const URL_WS = `${SITIO}/workshop`;
const TITULO_SEO = "Curso de marketing con IA y Claude en español | ALMA";
const DESCRIPCION_SEO = "Curso de Claude en español para emprendedoras: sin programar armas tus agentes de IA para marketing, tu página de ventas que cobra y tu CRM.";
const TITULO_OG = "ALMA: curso de marketing con IA y Claude, sin programar";
const DESCRIPCION = WORKSHOP.descripcion;
const IMAGEN_OG = { url: "/og-alma.png", width: 1200, height: 630, alt: "ALMA by Conexión: Dale ALMA a tu negocio con IA" };
export const metadata: Metadata = {
  title: TITULO_SEO,
  description: DESCRIPCION_SEO,
  alternates: { canonical: URL_WS },
  openGraph: { title: TITULO_OG, description: DESCRIPCION, url: URL_WS, siteName: "Conexión", locale: "es_CO", type: "website", images: [IMAGEN_OG] },
  twitter: { card: "summary_large_image", title: TITULO_OG, description: DESCRIPCION, images: [IMAGEN_OG.url] },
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
  const comprar = "/workshop/comprar";
  // Preguntas frecuentes: la misma lista alimenta la sección visible y el FAQPage del JSON-LD (el texto coincide).
  const faq = WORKSHOP.faq({ usd: precio, lecciones: nLecciones, meses });

  // Datos estructurados (Course + FAQPage + Organization + Person) para Google y los buscadores de IA.
  const precioUsd = t?.curso.precio_usd || 74; // respaldo: el precio de la oferta del 1-dic-2026 si la base no responde
  const datos = {
    "@context": "https://schema.org",
    "@graph": [
      ORGANIZACION,
      FERNANDA,
      SITIO_WEB,
      {
        "@type": "WebPage",
        "@id": `${URL_WS}#pagina`,
        url: URL_WS,
        name: TITULO_SEO,
        description: DESCRIPCION_SEO,
        inLanguage: "es",
        isPartOf: { "@id": ID.sitio },
        about: { "@id": `${URL_WS}#curso` },
        primaryImageOfPage: `${SITIO}${IMAGEN_OG.url}`,
      },
      {
        "@type": "Course",
        "@id": `${URL_WS}#curso`,
        name: "ALMA: curso de marketing con IA y Claude",
        alternateName: WORKSHOP.marca,
        description: `${WORKSHOP.bajada} ${nLecciones} lecciones cortas grabadas, una clínica en vivo cada mes y ${meses ?? 12} meses de acceso. Módulos A·L·M·A: Arquetipo, Landing, Marca y Agentes, más tu CRM.`,
        url: URL_WS,
        image: `${SITIO}${IMAGEN_OG.url}`,
        inLanguage: "es",
        provider: { "@id": ID.organizacion },
        author: { "@id": ID.fer },
        isAccessibleForFree: false,
        educationalLevel: "Principiante",
        timeRequired: "PT2H45M",
        coursePrerequisites: [
          "Computador con Windows o Mac y conexión a internet",
          "Suscripción a Claude Pro (USD 20 al mes, se paga a Anthropic)",
        ],
        teaches: [
          "Definir el arquetipo y la voz de tu marca",
          "Instalar Visual Studio Code y Claude Code y trabajar con Claude sin programar",
          "Armar un equipo de 6 agentes de IA para marketing",
          "Crear con IA una página de ventas con botón de pago (Bold, Hotmart o Stripe)",
          "Crear tu mini manual de marca, tu video de 60 segundos y piezas para redes",
          "Armar tu CRM en el celular",
        ],
        audience: { "@type": "Audience", audienceType: "Terapeutas, psicólogas, coaches y marcas personales de Latinoamérica y de la comunidad latina de EE. UU. que venden por Instagram y WhatsApp" },
        syllabusSections: modulos.map((m) => ({ "@type": "Syllabus", name: m.titulo, description: m.haces, ...(m.minutos ? { timeRequired: `PT${m.minutos}M` } : {}) })),
        offers: {
          "@type": "Offer",
          category: "Paid",
          price: precioUsd,
          priceCurrency: "USD",
          availability: abierta ? "https://schema.org/InStock" : "https://schema.org/SoldOut",
          validThrough: WORKSHOP.cierreVenta,
          url: URL_WS,
          seller: { "@id": ID.organizacion },
        },
        hasCourseInstance: {
          "@type": "CourseInstance",
          courseMode: "Online",
          courseWorkload: "PT2H45M",
          inLanguage: "es",
          instructor: { "@id": ID.fer },
          description: `${nLecciones} lecciones grabadas que ves a tu ritmo y una clínica en vivo de 60 minutos cada mes.`,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${URL_WS}#preguntas`,
        url: URL_WS,
        inLanguage: "es",
        isPartOf: { "@id": `${URL_WS}#pagina` },
        mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: textoRespuesta(a) } })),
      },
    ],
  };
  const H = () => <>{WORKSHOP.titular.antes} <span className="rojo">{WORKSHOP.titular.resaltado}</span> {WORKSHOP.titular.despues}</>;
  // Botón de compra: después del 31-dic-2026 (23:59 hora Colombia) dice «Venta cerrada» y no lleva a pagar.
  const Comprar = ({ texto = WORKSHOP.cta, clase = "btn btn-big" }: { texto?: string; clase?: string }) =>
    abierta
      ? <Link href={comprar} className={clase} data-evento="workshop_cta">{texto}</Link>
      : <span className={`${clase} ws-cerrado`} aria-disabled="true">Venta cerrada</span>;
  let numero = 0;

  return (
    <div className="lp ws">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(datos) }} />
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
          {abierta ? (precio ? `Precio de fin de año: ${precio} hasta el 31 de diciembre.` : WORKSHOP.avisoCierre) : WORKSHOP.ventaCerradaTexto}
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
              <span>Tu precio hasta el 31 de diciembre</span>
              <strong>{precio}</strong>
              <span>pago único</span>
            </div>
          )}
          <Comprar texto={precio ? `Quiero entrar a ALMA por ${precio}` : WORKSHOP.cta} />
        </div>
        <div className="ws-cuenta-notas">
          <p><span className="ws-ico ws-ico-sm"><Icono nombre="receipt" tamano={18} /></span><span><strong>{WORKSHOP.cuenta.empezar}</strong> {WORKSHOP.cuenta.empezarDetalle(precio ?? "El precio")}</span></p>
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
          {faq.map(([q, a, enlace]) => (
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

      {/* S11 · Urgencia real */}
      <section className="lp-sec" id="cierre-venta">
        <div className="ws-urgencia">
          <span className="ws-ico"><Icono nombre="calendar" /></span>
          {abierta
            ? <p><strong>{WORKSHOP.urgencia.titulo}</strong> {WORKSHOP.urgencia.texto}</p>
            : <p><strong>{WORKSHOP.ventaCerradaTexto}</strong></p>}
        </div>
      </section>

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

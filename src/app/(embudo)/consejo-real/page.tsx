import Link from "next/link";
import type { Metadata } from "next";
import { BarraReserva } from "./barra-reserva";
import { Clientes } from "@/components/landing/clientes";
import { CLIENTES, TRAYECTORIA } from "@/lib/autoridad";
import { CONSEJO, WA_DUDA } from "@/lib/consejo-real-config";

// Consejo Real · Estrategia de Marca y Ventas 1 a 1 con Fernanda Conde (Conexión). Aprobada por Fer el 1-dic-2026.
// Copy: Desktop\Brujula_pagina_copy_v2_2026-12-01.md (copy-ofertas; nombre elegido por Fer: Consejo Real).
// Dos sesiones de 60 min (El Consejo → La Investidura), SIN garantía: entregables claros. Los botones llevan a
// /consejo-real/comprar (pago con Bold, USD 147); al pagar, las 2 fechas se acuerdan por WhatsApp.
// Datos compartidos: src/lib/consejo-real-config.ts. Sin cupos (Fer, 1-dic). Para hombres y mujeres; la pauta en Meta es central (audio de Francisco, mentor de empleabilidad).

const RESERVAR = `${CONSEJO.ruta}/comprar`;
const S1 = `Sesión 1 · ${CONSEJO.sesion1}`;
const S2 = `Sesión 2 · ${CONSEJO.sesion2}`;

export const metadata: Metadata = {
  title: "Consejo Real · Estrategia de Marca y Ventas 1 a 1 | Conexión",
  description: "Dos sesiones 1 a 1 con Fernanda Conde: revisamos todo tu camino de venta, de tu perfil a tu pauta en Meta, y sales con tu plan de 90 días y tus piezas hechas. USD 147.",
  alternates: { canonical: "https://conexionteam.app/consejo-real" },
  openGraph: {
    title: "Consejo Real · Estrategia de Marca y Ventas 1 a 1 con Fernanda Conde",
    description: "Descubre qué frena tus ventas y sal con tu marca lista para usar. Dos sesiones en vivo. USD 147.",
    url: "https://conexionteam.app/consejo-real",
    siteName: "Conexión",
    locale: "es_CO",
    type: "website",
  },
};

const DATOS = [["🎥", "2 sesiones de 60 min, grabadas"], ["📜", "Plan de 90 días, con tu pauta"], ["✨", "Claude Code listo con tu marca"], ["💬", "14 días de WhatsApp"]];
const DOLORES = [
  "Publicas en Instagram, pero no sabes qué te trae clientes.",
  "Te escriben por WhatsApp y muchos no terminan comprando.",
  "Pagas pauta en Meta, pero te escribe gente que no puede pagar o no entiende lo que ofreces.",
  "Tu bio no dice con claridad a quién ayudas ni qué vendes.",
  "Sabes que la IA te podría ahorrar horas, pero te da pereza ponerte a aprender otro curso.",
  "Ya compraste cursos y no los terminaste.",
  "Quieres que alguien mire tu caso y te diga qué hacer primero.",
];
const PIEZAS = [
  ["💬", "Tu mensaje", "¿Se entiende en 10 segundos a quién ayudas?"],
  ["🏷️", "Tu oferta", "¿Qué vendes, a qué precio y cómo te compran?"],
  ["📱", "Tu perfil", "¿Tu bio y tus destacados invitan a escribirte?"],
  ["🖼️", "Tu contenido", "¿Lo que publicas abre conversaciones?"],
  ["🛣️", "Tu camino de venta", "¿Qué pasa desde que te descubren hasta que te pagan?"],
  ["📣", "Tu pauta", "¿Tus anuncios llegan a quien puede pagarte? Segmentación, presupuesto, anuncio y el camino a WhatsApp."],
];
const PASOS = [
  ["💳", "Reservas y pagas en línea.", "Tocas el botón, dejas tus datos y pagas con Bold, con tarjeta y en dólares, desde cualquier país. Por WhatsApp acordamos las fechas de tus 2 sesiones."],
  ["🗺️", `${S1} (60 min).`, "Antes de vernos reviso tu Instagram. En la videollamada hacemos el semáforo de tus 6 piezas, de tu perfil a tu pauta (revisamos contigo tu Administrador de anuncios), y decidimos qué arreglar primero."],
  ["📜", "Entre sesiones: tu plan y tu tarea.", `Yo escribo tu plan de 90 días, con tu estrategia de pauta, y te lo envío ${CONSEJO.entregaPlan}. Tú me mandas el cuestionario, tus fotos y los datos de tu oferta.`],
  ["👑", `${S2} (60 min), de 3 a 5 días después.`, "Con pantalla compartida, ajustamos tu segmentación en Meta, te dejo Claude Code listo con tu marca y sales con tu bio, tu oferta en una frase, tu primer contenido y el texto de tu primer anuncio. Después tienes 14 días de WhatsApp para tus dudas."],
];
const INCLUYE = [
  ["🗺️", `${S1}: 60 min 1 a 1, grabada, con el semáforo de tus 6 piezas y la revisión de tu pauta`, "Sabes qué frena tus ventas y qué arreglar primero.", "USD 97"],
  ["📜", "Plan escrito de 90 días, con tu estrategia de pauta (público, presupuesto y anuncios), 3 bios y 10 ideas de contenido, entregado antes de la Sesión 2", "Sabes qué hacer cada semana, en tu contenido y en tu pauta.", "USD 153"],
  ["👑", `${S2}: 60 min 1 a 1, grabada, con pantalla compartida`, "Lo hacemos contigo en tu pantalla y no tienes que aprenderlo por tu cuenta.", "USD 97"],
  ["✨", "Tu segmentación ajustada en Meta y Claude Code configurado con tu marca, más tu bio, tu oferta en una frase, tu primer contenido y el texto de tu primer anuncio", "Sales con piezas hechas y una herramienta lista para seguir creando.", "Incluido"],
  ["💬", "14 días de WhatsApp después de la Sesión 2", "No te quedas sin apoyo mientras aplicas.", "Incluido"],
];
const HITOS = [
  ["🗺️", `Día 1 · ${S1}`, ["Tu semáforo de las 6 piezas y qué arreglar primero.", "Qué está fallando en tu pauta y por qué.", `La grabación de la sesión, en ${CONSEJO.entregaGrabaciones}.`]],
  ["📜", "Antes de la Sesión 2", ["Tu plan escrito de 90 días.", "Tu estrategia de pauta: público, presupuesto y anuncios.", "3 bios listas para elegir.", "10 ideas de contenido."]],
  ["👑", `Día 3 a 5 · ${S2}`, ["Tu segmentación ajustada en Meta.", "Claude Code configurado con tu marca, en tu computador.", "Tu bio nueva.", "Tu oferta en una frase.", "Tu primer contenido hecho.", "El texto de tu primer anuncio.", `La grabación de la sesión, en ${CONSEJO.entregaGrabaciones}.`]],
  ["💬", "Los 14 días siguientes", ["WhatsApp conmigo para tus dudas mientras aplicas."]],
] as const;
const ENTREGABLES = [
  "2 sesiones en vivo de 60 minutos y sus 2 grabaciones",
  "Plan escrito de 90 días, entregado antes de la Sesión 2",
  "Tu estrategia de pauta: público, presupuesto y anuncios",
  "Tu segmentación ajustada en Meta",
  "3 bios",
  "10 ideas de contenido",
  "Tu oferta en una frase",
  "Tu primer contenido, hecho",
  "El texto de tu primer anuncio",
  "Claude Code configurado con tu marca",
  "14 días de WhatsApp",
];
const SI = [
  "Tienes una marca personal de servicios: mentorías, coaching, terapia, asesoría o consultoría. Seas hombre o mujer.",
  "Vendes o quieres vender por Instagram, WhatsApp y anuncios en Meta.",
  "Ya pautas y te llega gente que no compra, o quieres empezar a pautar sin quemar plata.",
  "Tienes, o vas a tener, Claude Pro con Claude Code en tu computador.",
  "Prefieres que te lo enseñen haciéndolo, no estudiando.",
  "Quieres salir de las sesiones con cosas hechas, no solo con ideas.",
  "Vas a dedicarle algunas horas a la semana en los próximos 3 meses.",
];
const NO = [
  "Buscas que te garanticen ventas. Nadie honesto puede hacerlo.",
  "Quieres que te lo hagan todo, de principio a fin. Para eso está la implementación de Conexión.",
  "Vendes productos físicos o tienes una tienda de catálogo.",
  "Tienes una empresa grande con equipo de marketing propio.",
];
const FAQ: [string, React.ReactNode][] = [
  ["¿Qué recibo exactamente y cuándo?", <>En la Sesión 1: tu semáforo y la grabación. Antes de la Sesión 2: tu plan de 90 días, con tu estrategia de pauta, 3 bios y 10 ideas. En la Sesión 2: tu segmentación ajustada en Meta, Claude Code configurado con tu marca, tu bio, tu oferta en una frase, tu primer contenido, el texto de tu primer anuncio y la grabación. Después: 14 días de WhatsApp. Todo queda por escrito y grabado; las grabaciones te llegan en {CONSEJO.entregaGrabaciones}.</>],
  ["Ya pauto en Meta, pero me escribe gente que no puede pagar. ¿Esto me sirve?", "Sí, es de lo que más vemos. En la Sesión 1 revisamos contigo tu Administrador de anuncios: a quién le llega tu pauta, con qué segmentación, presupuesto y mensaje, y por qué te escribe gente que no es tu cliente. En tu plan va tu estrategia de pauta (público, presupuesto y anuncios) y en la Sesión 2 dejamos ajustada tu segmentación y el texto de tu primer anuncio. Si aún no pautas, te digo si conviene empezar y con cuánto."],
  ["¿Me garantizas clientes o ventas?", "No. Nadie honesto puede garantizarlo. Lo que sí te llevas: saber qué frena tus ventas, tus primeras piezas hechas y un plan escrito. Lo que pase después depende de aplicarlo, de tu mercado y de tu oferta."],
  ["No sé de tecnología y me da pereza aprender. ¿Me sirve?", "Sí, justo para eso está hecha. No tienes que estudiar nada. En la Sesión 2 compartimos pantalla y lo configuramos contigo, paso a paso. Tú solo sigues lo que vamos haciendo."],
  ["¿Qué necesito?", "Un computador (Windows o Mac) con internet y una cuenta de Claude Pro (USD 20 al mes) con Claude Code, el asistente de IA que dejamos configurado con tu marca en la Sesión 2. Es un requisito: Claude Code no viene en el plan gratis. Si aún no lo tienes instalado, antes de la Sesión 2 te envío la guía paso a paso. Si ya pautas, ten a mano el acceso a tu Administrador de anuncios de Meta. Entre sesiones, separa unos 30 minutos para tu tarea: cuestionario, fotos y datos de tu oferta."],
  ["¿Es en vivo o grabado?", "En vivo, en dos videollamadas conmigo. Las dos se graban y te envío las grabaciones."],
  ["¿Cómo pago y cuándo son las sesiones?", `Tocas el botón, dejas tus datos y pagas con Bold: USD 147, en un solo pago, con tarjeta y desde cualquier país. Al confirmarse el pago, me escribes por WhatsApp y acordamos las fechas: la Sesión 2 va de 3 a 5 días después de la Sesión 1, y tienes hasta ${CONSEJO.plazoSesion2} para tomarla.`],
  ["¿Sirve para mi negocio?", "Está pensada para marcas personales de servicios, de hombres y mujeres: mentorías, coaching, terapia, asesoría y consultoría. Si vendes productos físicos, no es la mejor opción. Si dudas, escríbeme antes de pagar."],
  ["¿En qué se diferencia de la llamada gratis de Conexión?", "La llamada gratis es con el equipo y sirve para cotizar la implementación: que Conexión lo haga por ti. El Consejo Real es conmigo, son dos sesiones y sales con tus piezas hechas y un plan para hacerlo tú. Si prefieres que te lo hagamos, agenda la llamada gratis."],
];

function Boton({ micro = "USD 147 · Pago único con Bold · Al pagar coordinamos tus 2 fechas por WhatsApp" }: { micro?: string }) {
  return (
    <div className="br-cta">
      <Link className="btn btn-big" href={RESERVAR} data-evento="cta_consejo">Quiero mi Consejo Real</Link>
      <p className="muted small">{micro}</p>
    </div>
  );
}

export default function ConsejoRealPage() {
  return (
    <div className="lp brujula">
      <header className="lp-top">
        <Link href="/vsl" aria-label="Conexión">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-3d.png" alt="Conexión" className="lp-top-logo" />
        </Link>
        <Link href={RESERVAR} className="btn lp-top-cta" data-evento="cta_consejo">Quiero mi Consejo Real</Link>
      </header>

      <section className="lp-hero br-hero">
        <p className="eyebrow">👑 Consejo Real · Consultoría 1 a 1 con Fernanda Conde</p>
        <h1 className="lp-h1">Descubre qué frena tus ventas y sal con tu marca <span className="br-rojo">lista</span> para usar.</h1>
        <p className="lp-lead">Dos sesiones en vivo con Fer, en una misma semana, para revisar todo tu camino de venta: tu mensaje, tu perfil, tu contenido y tu pauta en Meta. En la primera ves qué te está frenando. En la segunda lo hacemos contigo: sales con tu segmentación ajustada, tu bio, tu oferta, tu primer contenido y tu primer anuncio. Sin estudiar un curso.</p>
        <ul className="br-datos">{DATOS.map(([i, t]) => <li key={t}><span aria-hidden="true">{i}</span>{t}</li>)}</ul>
        <Boton />
      </section>

      <section className="lp-sec">
        <h2 className="lp-h2">¿Te pasa esto?</h2>
        <ul className="br-check">{DOLORES.map((t) => <li key={t}>{t}</li>)}</ul>
        <p className="br-puente">No necesitas otro curso. Necesitas que alguien se siente contigo y te lo deje funcionando.</p>
        <p className="eyebrow">Eso es el Consejo Real</p>
        <p className="lp-lead">Dos sesiones 1 a 1 con Fernanda, de 60 minutos cada una, separadas por 3 a 5 días.</p>
        <div className="br-dos">
          <article className="br-card">
            <span className="br-ico" aria-hidden="true">🗺️</span>
            <h3>{S1} <small>Estrategia · 60 min</small></h3>
            <p>Revisamos las 6 piezas de tu marca, de tu mensaje a tu pauta, y a cada una le damos un color: <b className="br-sem v">verde</b> si funciona, <b className="br-sem a">amarillo</b> si se puede mejorar y <b className="br-sem r">rojo</b> si es lo que más frena tus ventas. Sales sabiendo qué arreglar primero.</p>
          </article>
          <article className="br-card">
            <span className="br-ico" aria-hidden="true">👑</span>
            <h3>{S2} <small>Implementación · 60 min</small></h3>
            <p>Compartimos pantalla, ajustamos tu segmentación en Meta y te dejo configurado Claude Code, tu asistente de IA en el computador, con tu marca: sabe a quién ayudas, cómo hablas y qué vendes. Con tu plan como guion, sacamos ahí mismo tu bio, tu oferta en una frase, tu primer contenido y el texto de tu primer anuncio.</p>
          </article>
        </div>
        <p className="br-entre"><span aria-hidden="true">📜</span> <b>Entre sesiones:</b> yo escribo tu plan de 90 días, con tu estrategia de pauta, 3 bios y 10 ideas de contenido. Tú me envías tu tarea: el cuestionario, tus fotos y los datos de tu oferta.</p>
        <h3 className="br-sub">Las 6 piezas que revisamos en {CONSEJO.sesion1}</h3>
        <ul className="br-piezas">{PIEZAS.map(([i, t, d]) => <li key={t}><span aria-hidden="true">{i}</span><strong>{t}</strong><small>{d}</small></li>)}</ul>
        <Boton />
      </section>

      <section className="lp-sec">
        <h2 className="lp-h2">Así funciona, en 4 pasos</h2>
        <ol className="lp-pasos">
          {PASOS.map(([i, t, d], n) => (
            <li key={t} className="lp-paso"><span className="lp-paso-n">{n + 1}</span><h3><span aria-hidden="true">{i}</span> {t}</h3><p>{d}</p></li>
          ))}
        </ol>
      </section>

      <section className="lp-sec">
        <h2 className="lp-h2">Todo lo que incluye tu Consejo Real</h2>
        <ul className="br-incluye">
          {INCLUYE.map(([i, t, d, v]) => (
            <li key={t}><span className="br-ico" aria-hidden="true">{i}</span><span><strong>{t}</strong><small>{d}</small></span><b className="br-valor">{v}</b></li>
          ))}
        </ul>
        <div className="br-total">
          <p><span>Valor de referencia</span><s>USD {CONSEJO.valorReferenciaUsd}</s></p>
          <p className="br-precio"><span>Tu precio</span><b>USD {CONSEJO.precioUsd}</b></p>
        </div>
        <p className="lp-lead">En el mercado, una sesión de marca personal con plan escrito cuesta en promedio unos USD 250. Aquí tienes eso, con tu estrategia de pauta incluida, más una segunda sesión para dejarlo hecho contigo: tu segmentación ajustada, Claude Code listo y tus primeras piezas terminadas. Todo por USD 147, en un solo pago.</p>
        <Boton />
      </section>

      <section className="lp-sec">
        <h2 className="lp-h2">Lo que te llevas, por escrito</h2>
        <p className="lp-lead">Sin letra pequeña. Esto es exactamente lo que recibes y cuándo.</p>
        <ol className="br-linea">
          {HITOS.map(([i, t, items]) => (
            <li key={t}><span className="br-ico" aria-hidden="true">{i}</span><strong>{t}</strong><ul>{items.map((x) => <li key={x}>{x}</li>)}</ul></li>
          ))}
        </ol>
        <ul className="br-check br-entregables">{ENTREGABLES.map((t) => <li key={t}>{t}</li>)}</ul>
        <p className="lp-lead">Cada Consejo Real lo hago yo, en persona: reviso tu marca y tu pauta, escribo tu plan y me siento contigo dos veces.</p>
        <Boton />
      </section>

      <section className="lp-sec">
        <h2 className="lp-h2">¿Es para ti?</h2>
        <div className="br-dos">
          <div className="br-card"><h3>Es para ti si…</h3><ul className="br-check">{SI.map((t) => <li key={t}>{t}</li>)}</ul></div>
          <div className="br-card br-no"><h3>No es para ti si…</h3><ul className="br-x">{NO.map((t) => <li key={t}>{t}</li>)}</ul></div>
        </div>
      </section>

      <section className="lp-sec lp-tray">
        <p className="eyebrow">Quién te guía · Fernanda Conde</p>
        <h2 className="lp-h2">He estado detrás de marcas que venden</h2>
        <p className="lp-sub">Producción audiovisual, lanzamientos de más de USD 100.000 en ventas y los sistemas con IA que hoy uso con mis clientes. Creadores, expertos, médicos y empresas en Latinoamérica, España y otros países.</p>
        <Clientes clientes={CLIENTES} />
        <div className="marquee marquee-mini" aria-hidden="true">
          <div className="marquee-fila">
            {[...TRAYECTORIA, ...TRAYECTORIA].map((n, i) => (
              <span key={i} className="marquee-item">{n}<i>●</i></span>
            ))}
          </div>
        </div>
        <ul className="sr-only">{TRAYECTORIA.map((n) => <li key={n}>{n}</li>)}</ul>
      </section>

      <section className="lp-sec">
        <h2 className="lp-h2">Preguntas frecuentes</h2>
        <div className="faq">
          {FAQ.map(([p, r]) => (
            <details key={p} className="faq-item"><summary>{p}<span aria-hidden="true" className="faq-mas" /></summary><p>{r}</p></details>
          ))}
        </div>
        <div className="br-cta"><a className="btn br-duda" href={WA_DUDA} target="_blank" rel="noopener" data-evento="cta_consejo_duda">Tengo una duda</a></div>
      </section>

      <section className="lp-final br-final" id="cierre">
        <h2 className="lp-h2">Deja de adivinar. Sal con tu marca lista para vender.</h2>
        <p className="lp-lead">Dos sesiones conmigo en una misma semana. Todo tu camino de venta revisado, de tu perfil a tu pauta. Tu plan de 90 días por escrito. Tu segmentación ajustada, tu bio, tu oferta, tu primer contenido y tu primer anuncio, hechos contigo. Y 14 días de WhatsApp.</p>
        <Boton micro="USD 147 · Pago único · 2 sesiones en vivo" />
        <p className="small"><Link href="/aplicar">¿Prefieres que te lo hagamos todo? Conoce la implementación de Conexión →</Link></p>
      </section>

      <footer className="lp-foot">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-3d.png" alt="Conexión" />
        <nav className="lp-legal" aria-label="Legal"><Link href="/privacidad">Privacidad</Link><Link href="/terminos">Términos</Link></nav>
        <p className="lp-descargo">Cada negocio es distinto. Esta consultoría es una asesoría de marketing y no promete ingresos ni resultados específicos. No es asesoría clínica, legal ni financiera.</p>
      </footer>

      <BarraReserva href={RESERVAR} />
    </div>
  );
}

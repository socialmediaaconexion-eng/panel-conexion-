import Link from "next/link";
import type { Metadata } from "next";
import { BarraReserva } from "./barra-reserva";
import { CONSEJO, WA_DUDA } from "@/lib/consejo-real-config";

// Consejo Real · Estrategia de Marca y Ventas 1 a 1 con Fernanda Conde (Conexión). Aprobada por Fer el 1-dic-2026.
// Copy: Desktop\Brujula_pagina_copy_v2_2026-12-01.md (copy-ofertas; nombre elegido por Fer: Consejo Real).
// Dos sesiones de 60 min (El Consejo → La Investidura), SIN garantía: entregables claros. Los botones llevan a
// /consejo-real/comprar (pago con Bold, USD 147); al pagar, las 2 fechas se acuerdan por WhatsApp.
// Cupos y datos compartidos: src/lib/consejo-real-config.ts (los cupos se actualizan A MANO y siempre deben ser reales).

const RESERVAR = `${CONSEJO.ruta}/comprar`;
const S1 = `Sesión 1 · ${CONSEJO.sesion1}`;
const S2 = `Sesión 2 · ${CONSEJO.sesion2}`;

export const metadata: Metadata = {
  title: "Consejo Real · Estrategia de Marca y Ventas 1 a 1 | Conexión",
  description: "Dos sesiones 1 a 1 con Fernanda Conde: ves qué frena tus ventas y sales con tu bio, tu oferta y tu primer contenido hechos. Plan de 90 días. USD 147.",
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

const DATOS = [["🎥", "2 sesiones de 60 min, grabadas"], ["📜", "Plan escrito de 90 días"], ["✨", "Tu asistente de IA listo con tu marca"], ["💬", "14 días de WhatsApp"]];
const DOLORES = [
  "Publicas en Instagram, pero no sabes qué te trae clientes.",
  "Te escriben por WhatsApp y muchos no terminan comprando.",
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
];
const PASOS = [
  ["💳", "Reservas y pagas en línea.", "Tocas el botón, dejas tus datos y pagas con Bold, con tarjeta y en dólares, desde cualquier país. Por WhatsApp acordamos las fechas de tus 2 sesiones."],
  ["🗺️", `${S1} (60 min).`, "Antes de vernos reviso tu Instagram. En la videollamada hacemos el semáforo de tus 5 piezas y decidimos qué arreglar primero."],
  ["📜", "Entre sesiones: tu plan y tu tarea.", `Yo escribo tu plan de 90 días y te lo envío ${CONSEJO.entregaPlan}. Tú me mandas el cuestionario, tus fotos y los datos de tu oferta.`],
  ["👑", `${S2} (60 min), de 3 a 5 días después.`, "Con pantalla compartida, te dejo Claude listo con tu marca y sales con tu bio, tu oferta en una frase y tu primer contenido hechos. Después tienes 14 días de WhatsApp para tus dudas."],
];
const INCLUYE = [
  ["🗺️", `${S1}: 60 min 1 a 1, grabada, con el semáforo de tus 5 piezas`, "Sabes qué frena tus ventas y qué arreglar primero.", "USD 97"],
  ["📜", "Plan escrito de 90 días, con 3 bios y 10 ideas de contenido, entregado antes de la Sesión 2", "Sabes qué hacer cada semana y no te quedas en blanco.", "USD 153"],
  ["👑", `${S2}: 60 min 1 a 1, grabada, con pantalla compartida`, "Lo hacemos juntas en tu pantalla y no tienes que aprenderlo sola.", "USD 97"],
  ["✨", "Tu asistente de IA configurado con tu marca, más tu bio, tu oferta en una frase y tu primer contenido", "Sales con piezas hechas y una herramienta lista para seguir creando.", "Incluido"],
  ["💬", "14 días de WhatsApp después de la Sesión 2", "No te quedas sola mientras aplicas.", "Incluido"],
];
const HITOS = [
  ["🗺️", `Día 1 · ${S1}`, ["Tu semáforo de las 5 piezas y qué arreglar primero.", `La grabación de la sesión, en ${CONSEJO.entregaGrabaciones}.`]],
  ["📜", "Antes de la Sesión 2", ["Tu plan escrito de 90 días.", "3 bios listas para elegir.", "10 ideas de contenido."]],
  ["👑", `Día 3 a 5 · ${S2}`, ["Claude configurado con tu marca, en tu cuenta.", "Tu bio nueva.", "Tu oferta en una frase.", "Tu primer contenido hecho.", `La grabación de la sesión, en ${CONSEJO.entregaGrabaciones}.`]],
  ["💬", "Los 14 días siguientes", ["WhatsApp conmigo para tus dudas mientras aplicas."]],
] as const;
const ENTREGABLES = [
  "2 sesiones en vivo de 60 minutos y sus 2 grabaciones",
  "Plan escrito de 90 días, entregado antes de la Sesión 2",
  "3 bios",
  "10 ideas de contenido",
  "Tu oferta en una frase",
  "Tu primer contenido, hecho",
  "Claude configurado con tu marca",
  "14 días de WhatsApp",
];
const SI = [
  "Tienes un negocio de servicios: terapia, psicología, coaching, asesoría o consultoría.",
  "Vendes o quieres vender por Instagram y WhatsApp.",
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
  ["¿Qué recibo exactamente y cuándo?", <>En la Sesión 1: tu semáforo y la grabación. Antes de la Sesión 2: tu plan de 90 días, con 3 bios y 10 ideas. En la Sesión 2: Claude configurado con tu marca, tu bio, tu oferta en una frase, tu primer contenido y la grabación. Después: 14 días de WhatsApp. Todo queda por escrito y grabado; las grabaciones te llegan en {CONSEJO.entregaGrabaciones}.</>],
  ["¿Me garantizas clientes o ventas?", "No. Nadie honesto puede garantizarlo. Lo que sí te llevas: saber qué frena tus ventas, tus primeras piezas hechas y un plan escrito. Lo que pase después depende de aplicarlo, de tu mercado y de tu oferta."],
  ["No sé de tecnología y me da pereza aprender. ¿Me sirve?", "Sí, justo para eso está hecha. No tienes que estudiar nada. En la Sesión 2 compartimos pantalla y lo configuramos juntas, paso a paso. Tú solo sigues lo que vamos haciendo."],
  ["¿Qué necesito?", "Una computadora con internet y una cuenta de Claude, el asistente de IA que vamos a configurar en la Sesión 2. Por WhatsApp te digo cómo abrirla. Tiene un plan gratis con límites; el plan Pro cuesta USD 20 al mes y tú decides si lo tomas. Entre sesiones, separa unos 30 minutos para tu tarea: cuestionario, fotos y datos de tu oferta."],
  ["¿Es en vivo o grabado?", "En vivo, en dos videollamadas conmigo. Las dos se graban y te envío las grabaciones."],
  ["¿Cómo pago y cuándo son las sesiones?", `Tocas el botón, dejas tus datos y pagas con Bold: USD 147, en un solo pago, con tarjeta y desde cualquier país. Al confirmarse el pago, me escribes por WhatsApp y acordamos las fechas: la Sesión 2 va de 3 a 5 días después de la Sesión 1, y tienes hasta ${CONSEJO.plazoSesion2} para tomarla.`],
  ["¿Sirve para mi negocio?", "Está pensada para servicios: terapia, psicología, coaching, asesoría y consultoría. Si vendes productos físicos, no es la mejor opción. Si dudas, escríbeme antes de pagar."],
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
        <p className="lp-lead">Dos sesiones en vivo con Fer, en una misma semana. En la primera ves qué te está frenando. En la segunda lo hacemos juntas: sales con tu bio, tu oferta en una frase y tu primer contenido hechos. Sin estudiar un curso.</p>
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
            <p>Revisamos las 5 piezas de tu marca y a cada una le damos un color: <b className="br-sem v">verde</b> si funciona, <b className="br-sem a">amarillo</b> si se puede mejorar y <b className="br-sem r">rojo</b> si es lo que más frena tus ventas. Sales sabiendo qué arreglar primero.</p>
          </article>
          <article className="br-card">
            <span className="br-ico" aria-hidden="true">👑</span>
            <h3>{S2} <small>Implementación · 60 min</small></h3>
            <p>Compartimos pantalla y te dejo configurado tu asistente de IA (Claude) con tu marca: sabe a quién ayudas, cómo hablas y qué vendes. Con tu plan como guion, sacamos ahí mismo tu bio, tu oferta en una frase y tu primer contenido.</p>
          </article>
        </div>
        <p className="br-entre"><span aria-hidden="true">📜</span> <b>Entre sesiones:</b> yo escribo tu plan de 90 días, con 3 bios y 10 ideas de contenido. Tú me envías tu tarea: el cuestionario, tus fotos y los datos de tu oferta.</p>
        <h3 className="br-sub">Las 5 piezas que revisamos en {CONSEJO.sesion1}</h3>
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
        <p className="lp-lead">En el mercado, una sesión de marca personal con plan escrito cuesta en promedio unos USD 250. Aquí tienes eso, más una segunda sesión para dejarlo hecho contigo: tu asistente de IA listo y tus primeras piezas terminadas. Todo por USD 147, en un solo pago.</p>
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
        <h3 className="br-sub">Trabajo con pocas personas al mes</h3>
        <p className="lp-lead">Cada Consejo Real lo hago yo, en persona: reviso tu marca, escribo tu plan y me siento contigo dos veces. Por eso abro pocos cupos.</p>
        <ul className="br-cupos"><li>📅 <b>Diciembre:</b> 4 cupos.</li><li>📅 <b>Desde enero:</b> 8 cupos al mes.</li></ul>
        <Boton />
      </section>

      <section className="lp-sec">
        <h2 className="lp-h2">¿Es para ti?</h2>
        <div className="br-dos">
          <div className="br-card"><h3>Es para ti si…</h3><ul className="br-check">{SI.map((t) => <li key={t}>{t}</li>)}</ul></div>
          <div className="br-card br-no"><h3>No es para ti si…</h3><ul className="br-x">{NO.map((t) => <li key={t}>{t}</li>)}</ul></div>
        </div>
      </section>

      <section className="lp-sec br-fer">
        <h2 className="lp-h2">Hola, soy Fernanda Conde</h2>
        <p>Dirijo Conexión Agency. Empecé en producción audiovisual en Medellín, entre luces, cámaras y guiones. Ahí aprendí que, si no captas la atención en 3 segundos, no existes.</p>
        <p>Después pasé a los lanzamientos: medir qué video detiene a la gente, qué anuncio trae clientes y qué página vende. Estuve en lanzamientos que superaron los USD 100.000 en ventas.</p>
        <p>Hoy construyo con IA las páginas de venta, los botones de pago y los paneles que usamos con nuestros clientes. Por eso, en la Sesión 2 no te explico la teoría: lo hacemos juntas en tu pantalla.</p>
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
        <p className="lp-lead">Dos sesiones conmigo en una misma semana. Tu plan de 90 días por escrito. Tu bio, tu oferta y tu primer contenido, hechos juntas. Y 14 días de WhatsApp.</p>
        <Boton micro={`USD 147 · Pago único · 2 sesiones en vivo · ${CONSEJO.cuposMes}`} />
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

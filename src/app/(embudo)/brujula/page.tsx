import Link from "next/link";
import type { Metadata } from "next";
import { BarraWhatsapp } from "./barra-whatsapp";

// Brújula de Marca y Ventas · consultoría 1 a 1 con Fernanda Conde (Conexión). Aprobada por Fer el 1-dic-2026.
// Copy: Desktop\Brujula_pagina_copy_2026-12-01.md (agente copy-ofertas). Sin calendario ni pago en línea:
// todos los botones abren el WhatsApp de Fer con un mensaje ya escrito; fecha y pago se coordinan por ahí.
// Cupos: se actualizan A MANO en CUPOS_MES (siempre deben ser reales).

const WHATSAPP = "573044166768";
const wa = (texto: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
const WA_RESERVA = wa("Hola Fer, quiero mi Brújula de Marca y Ventas. ¿Qué fechas tienes disponibles?");
const WA_DUDA = wa("Hola Fer, tengo una duda sobre la Brújula de Marca y Ventas antes de reservar.");
const CUPOS_MES = "Diciembre: 4 cupos";

export const metadata: Metadata = {
  title: "Brújula de Marca y Ventas · Consultoría 1 a 1 | Conexión",
  description: "90 minutos 1 a 1 con Fernanda Conde: ves qué frena tus ventas y sales con tu bio, tu oferta y tu primer contenido hechos, juntas. USD 147.",
  alternates: { canonical: "https://conexionteam.app/brujula" },
  openGraph: {
    title: "Brújula de Marca y Ventas · Consultoría 1 a 1 con Fernanda Conde",
    description: "Descubre qué frena tus ventas y sal con tu marca lista para usar. USD 147.",
    url: "https://conexionteam.app/brujula",
    siteName: "Conexión",
    locale: "es_CO",
    type: "website",
  },
};

const DATOS = [["🎥", "90 minutos en vivo, grabados"], ["✨", "Tu asistente de IA listo con tu marca"], ["📄", "Plan escrito de 90 días"], ["💬", "14 días de WhatsApp"]];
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
  ["💬", "Me escribes por WhatsApp.", "Tocas el botón y se abre el chat con el mensaje listo. Ahí acordamos la fecha y el pago."],
  ["📋", "Me cuentas tu caso.", "Respondes un cuestionario corto por WhatsApp. Yo reviso tu Instagram y tu oferta antes de vernos."],
  ["🎥", "Nos vemos 90 minutos.", "Por videollamada y grabada. 45 minutos de brújula y 45 de manos a la obra. Sales con tu bio, tu oferta en una frase y tu primer contenido."],
  ["📄", "Recibes tu plan y te acompaño.", "En 5 días hábiles te llega tu plan escrito de 90 días. Y tienes 14 días de WhatsApp para tus dudas."],
];
const INCLUYE = [
  ["📋", "Cuestionario corto y revisión de tu Instagram y tu oferta", "La sesión arranca en lo importante, sin perder tiempo explicando.", "Incluido"],
  ["🎥", "Sesión 1 a 1 de 90 minutos con Fernanda, grabada", "La ves de nuevo cuando quieras, sin tomar notas.", "USD 97"],
  ["🧭", "La brújula: semáforo de tus 5 piezas", "Sabes qué frena tus ventas y qué arreglar primero.", "En la sesión"],
  ["✨", "Tu asistente de IA configurado con tu marca, más tu bio, tu oferta en una frase y tu primer contenido", "Sales con cosas hechas y una herramienta lista para seguir creando.", "Incluido"],
  ["📄", "Plan escrito de 90 días, con 3 bios y 10 ideas de contenido", "Sabes qué hacer cada semana y no te quedas en blanco.", "USD 153"],
  ["💬", "14 días de WhatsApp para dudas", "No te quedas sola mientras aplicas.", "Incluido"],
];
const SI = [
  "Tienes un negocio de servicios: terapia, psicología, coaching, asesoría o consultoría.",
  "Vendes o quieres vender por Instagram y WhatsApp.",
  "Prefieres que te lo enseñen haciéndolo, no estudiando.",
  "Quieres salir de la sesión con cosas hechas, no solo con ideas.",
  "Vas a dedicarle algunas horas a la semana en los próximos 3 meses.",
];
const NO = [
  "Buscas que te garanticen ventas. Nadie honesto puede hacerlo.",
  "Quieres que te lo hagan todo, de principio a fin. Para eso está la implementación de Conexión.",
  "Vendes productos físicos o tienes una tienda de catálogo.",
  "Tienes una empresa grande con equipo de marketing propio.",
];
const FAQ = [
  ["¿Me garantizas clientes o ventas?", "No. Nadie honesto puede garantizarlo. Lo que sí te llevas: saber qué frena tus ventas, tus primeras piezas hechas y un plan escrito. Lo que pase después depende de aplicarlo, de tu mercado y de tu oferta."],
  ["No sé de tecnología y me da pereza aprender. ¿Me sirve?", "Sí, justo para eso está hecha. No tienes que estudiar nada. En la segunda mitad compartimos pantalla y lo configuramos juntas, paso a paso. Tú solo sigues lo que vamos haciendo."],
  ["¿Qué necesito para la sesión?", "Una computadora con internet y una cuenta de Claude, el asistente de IA que vamos a configurar. Por WhatsApp te digo cómo abrirla antes de la sesión. Tiene un plan gratis con límites; el plan Pro cuesta USD 20 al mes y tú decides si lo tomas."],
  ["¿Es en vivo o grabado?", "En vivo, por videollamada, conmigo. Se graba y te envío la grabación."],
  ["¿Cómo pago y cuándo es la sesión?", "Tocas el botón y me escribes por WhatsApp. Ahí acordamos la fecha y te envío cómo pagar. Son USD 147, en un solo pago. La fecha queda confirmada cuando se hace el pago."],
  ["¿Y si no me sirve?", "Si al terminar la sesión sientes que no te sirvió, escríbeme en las 24 horas siguientes y te devuelvo el 100 %."],
  ["¿Sirve para mi negocio?", "Está pensada para servicios: terapia, psicología, coaching, asesoría y consultoría. Si vendes productos físicos, no es la mejor opción. Si dudas, escríbeme antes de pagar."],
  ["¿En qué se diferencia de la llamada gratis de Conexión?", "La llamada gratis es con el equipo y sirve para cotizar la implementación: que Conexión lo haga por ti. La Brújula es conmigo, dura 90 minutos y sales con tus piezas hechas y un plan para hacerlo tú. Si prefieres que te lo hagamos, agenda la llamada gratis."],
];

function Boton({ micro = "USD 147 · Pago único · Coordinamos fecha y pago por WhatsApp" }: { micro?: string }) {
  return (
    <div className="br-cta">
      <a className="btn btn-big" href={WA_RESERVA} target="_blank" rel="noopener" data-evento="cta_brujula">Quiero mi Brújula</a>
      <p className="muted small">{micro}</p>
    </div>
  );
}

export default function BrujulaPage() {
  return (
    <div className="lp brujula">
      <header className="lp-top">
        <Link href="/vsl" aria-label="Conexión">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-3d.png" alt="Conexión" className="lp-top-logo" />
        </Link>
        <a href={WA_RESERVA} className="btn lp-top-cta" target="_blank" rel="noopener" data-evento="cta_brujula">Quiero mi Brújula</a>
      </header>

      <section className="lp-hero br-hero">
        <p className="eyebrow">Consultoría 1 a 1 con Fernanda Conde</p>
        <h1 className="lp-h1">Descubre qué frena tus ventas y sal con tu marca <span className="br-rojo">lista</span> para usar.</h1>
        <p className="lp-lead">90 minutos con Fer. En la primera mitad ves qué te está frenando. En la segunda lo hacemos juntas: sales con tu bio, tu oferta en una frase y tu primer contenido hechos, sin tener que estudiar un curso.</p>
        <ul className="br-datos">{DATOS.map(([i, t]) => <li key={t}><span aria-hidden="true">{i}</span>{t}</li>)}</ul>
        <Boton />
      </section>

      <section className="lp-sec">
        <h2 className="lp-h2">¿Te pasa esto?</h2>
        <ul className="br-check">{DOLORES.map((t) => <li key={t}>{t}</li>)}</ul>
        <p className="br-puente">No necesitas otro curso. Necesitas que alguien se siente contigo y te lo deje funcionando.</p>
        <p className="eyebrow">Eso es la Brújula de Marca y Ventas</p>
        <p className="lp-lead">Una sesión 1 a 1 de 90 minutos con Fernanda, dividida en dos partes.</p>
        <div className="br-dos">
          <article className="br-card">
            <span className="br-ico" aria-hidden="true">🧭</span>
            <h3>Primera parte · La brújula <small>45 min</small></h3>
            <p>Revisamos las 5 piezas de tu marca y cada una sale con un color: <b className="br-sem v">verde</b> (funciona), <b className="br-sem a">amarillo</b> (se puede mejorar) o <b className="br-sem r">rojo</b> (es lo que más frena tus ventas). Sabes qué arreglar primero.</p>
          </article>
          <article className="br-card">
            <span className="br-ico" aria-hidden="true">🤝</span>
            <h3>Segunda parte · Manos a la obra, lo hacemos juntas <small>45 min</small></h3>
            <p>Compartimos pantalla y te dejo configurado tu asistente de IA (Claude) con tu marca: sabe a quién ayudas, cómo hablas y qué vendes. Ahí mismo sacamos tu bio, tu oferta en una frase y tu primer contenido.</p>
          </article>
        </div>
        <h3 className="br-sub">Las 5 piezas que revisa la brújula</h3>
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
        <h2 className="lp-h2">Todo lo que incluye tu Brújula</h2>
        <ul className="br-incluye">
          {INCLUYE.map(([i, t, d, v]) => (
            <li key={t}><span className="br-ico" aria-hidden="true">{i}</span><span><strong>{t}</strong><small>{d}</small></span><b className="br-valor">{v}</b></li>
          ))}
        </ul>
        <div className="br-total">
          <p><span>Valor de referencia</span><s>USD 250</s></p>
          <p className="br-precio"><span>Tu precio</span><b>USD 147</b></p>
        </div>
        <p className="lp-lead">En el mercado, una sesión de marca personal con plan escrito cuesta en promedio unos USD 250. Aquí tienes eso, y además salimos con tu asistente de IA listo y tus primeras piezas hechas. Todo por USD 147, en un solo pago.</p>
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
        <p>Hoy construyo con IA las páginas de venta, los botones de pago y los paneles que usamos con nuestros clientes. Por eso, en la segunda mitad de la sesión no te explico la teoría: lo hacemos juntas en tu pantalla.</p>
      </section>

      <section className="lp-sec">
        <div className="br-sello">
          <span aria-hidden="true">🛡️</span>
          <h2 className="lp-h2">Garantía de 24 horas</h2>
          <p>Si al terminar la sesión sientes que no te sirvió, escríbeme por WhatsApp en las 24 horas siguientes. Te devuelvo el 100 % de lo que pagaste.</p>
        </div>
        <h3 className="br-sub">Trabajo con pocas personas al mes</h3>
        <p className="lp-lead">Cada Brújula la hago yo, en persona: reviso tu marca, me siento contigo y escribo tu plan. Por eso abro pocos cupos.</p>
        <ul className="br-cupos"><li>📅 <b>Diciembre:</b> 4 cupos.</li><li>📅 <b>Desde enero:</b> 8 cupos al mes.</li></ul>
        <Boton />
      </section>

      <section className="lp-sec">
        <h2 className="lp-h2">Preguntas frecuentes</h2>
        <div className="faq">
          {FAQ.map(([p, r]) => (
            <details key={p} className="faq-item"><summary>{p}<span aria-hidden="true" className="faq-mas" /></summary><p>{r}</p></details>
          ))}
        </div>
        <div className="br-cta"><a className="btn br-duda" href={WA_DUDA} target="_blank" rel="noopener" data-evento="cta_brujula_duda">Tengo una duda</a></div>
      </section>

      <section className="lp-final br-final" id="cierre">
        <h2 className="lp-h2">Deja de adivinar. Sal con tu marca lista para vender.</h2>
        <p className="lp-lead">90 minutos conmigo. Tu bio, tu oferta y tu primer contenido, hechos juntas. Tu plan de 90 días por escrito y 14 días de WhatsApp.</p>
        <Boton micro={`USD 147 · Pago único · Garantía de 24 horas · ${CUPOS_MES}`} />
        <p className="small"><Link href="/aplicar">¿Prefieres que te lo hagamos todo? Conoce la implementación de Conexión →</Link></p>
      </section>

      <footer className="lp-foot">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-3d.png" alt="Conexión" />
        <nav className="lp-legal" aria-label="Legal"><Link href="/privacidad">Privacidad</Link><Link href="/terminos">Términos</Link></nav>
        <p className="lp-descargo">Cada negocio es distinto. Esta consultoría es una asesoría de marketing y no promete ingresos ni resultados específicos. No es asesoría clínica, legal ni financiera.</p>
      </footer>

      <BarraWhatsapp href={WA_RESERVA} />
    </div>
  );
}

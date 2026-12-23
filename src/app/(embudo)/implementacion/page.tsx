import Link from "next/link";
import type { Metadata } from "next";
import { Clientes } from "@/components/landing/clientes";
import { CLIENTES, TRAYECTORIA } from "@/lib/autoridad";
import { OPCIONES_IMPL } from "@/lib/implementacion";
import { copDeUsd, trmHoy } from "@/lib/trm";
import { wompiConfigurado } from "@/lib/wompi";
import { FormImplementacion, type PagoCop } from "./form";

export const revalidate = 3600; // la TRM cambia cada día

// Página de confianza + pago de la Implementación del Sistema de Captación Conexión (USD 1.800, o 2 cuotas de USD 900).
// Se envía a clientes que ya decidieron (no enlazada desde la landing): primero les da seguridad de lo que se entrega
// (entregables, 30 días, garantía, quién está detrás, qué pasa después de pagar, pago seguro) y al final el pago con Bold (USD) o Wompi (COP).
export const metadata: Metadata = {
  title: "Tu implementación con Conexión",
  description: "Tu sistema de captación con IA, implementado por Conexión en 30 días, con garantía de entrega.",
  robots: { index: false },
};

const ENTREGABLES = [
  ["🧭", "Estrategia", "Tu mensaje, tu cliente ideal y tu oferta claros."],
  ["🎬", "Tu video", "Guion y grabación del video que explica y vende."],
  ["🧲", "Tu página", "Landing con preguntas, agenda o pago y página de gracias."],
  ["📣", "Tus anuncios", "Campañas en Meta con públicos y anuncios listos."],
  ["📈", "Medición", "Sabes qué anuncio te trae cada persona y cada venta."],
  ["📱", "Tu panel", "Contactos, citas, ventas y alertas en tu celular."],
  ["⚙️", "Automatizaciones", "Recordatorios por correo y WhatsApp, y cobros."],
  ["🤝", "Entrega funcionando", "Te lo dejamos andando y te enseñamos a usarlo."],
];
const SEMANAS = [
  ["Semana 1", "Estrategia y guion", "Con tu audio, tu contenido y tu material definimos mensaje y oferta, y escribimos el guion."],
  ["Semana 2", "Página y panel", "Construimos tu página, tu panel y tus automatizaciones. Tú apruebas por WhatsApp."],
  ["Semana 3", "Grabación", "Un solo día, con el guion listo: tu video y tus fotos."],
  ["Semana 4", "Anuncios y entrega", "Apruebas el video y los anuncios, y te entregamos todo funcionando."],
];
const DESPUES = [
  ["Al instante", "Te llega el comprobante de pago a tu correo."],
  ["En menos de 24 horas", "Te escribimos por WhatsApp para darte la bienvenida y fijar las fechas."],
  ["Esa misma semana", "Te enviamos el cuestionario (lo respondes por audio) y la lista de accesos."],
  ["Día 1", "Arrancamos la estrategia. Desde ahí ves el avance en cada entrega."],
];
const FAQ = [
  ["¿Es seguro pagar aquí?", "Sí. El pago se hace en Bold, una pasarela de pagos colombiana regulada, con tarjeta de crédito o débito. Tus datos de tarjeta nunca pasan por nosotros y recibes el comprobante en tu correo."],
  ["¿Qué pasa si no me entregan a tiempo?", "Si el día 30 no está entregado lo acordado, seguimos trabajando sin costo hasta entregarlo. Es nuestra garantía de entrega."],
  ["¿Cuánto de mi tiempo necesitan?", "Unas 6 horas en total: un cuestionario por audio, los accesos, un día de grabación y algunas aprobaciones por WhatsApp. Lo demás lo hacemos nosotros."],
  ["¿Puedo pagar en 2 cuotas?", "Sí: USD 900 hoy y USD 900 al día 15 de la implementación. La segunda cuota te la enviamos por WhatsApp con su link de pago."],
  ["¿Qué no está incluido?", "La pauta (se paga directo a Meta, con tu tarjeta) y, si la grabación es fuera de Medellín, los viáticos."],
  ["¿Me garantizan ventas?", "No, y desconfía de quien lo haga. Lo que garantizamos es entregarte el sistema completo, funcionando y medido con total transparencia."],
];

const FAQ_PESOS = ["¿Puedo pagar en pesos colombianos?", "Sí. Elige «En pesos colombianos» y pagas en Wompi con PSE, Nequi o tarjeta. Es el mismo precio en dólares, convertido a la tasa oficial (TRM) del día."];

export default async function PagoImplementacion() {
  let cop: PagoCop = null;
  if (wompiConfigurado()) {
    const trm = await trmHoy();
    cop = { trm, unico: trm && copDeUsd(OPCIONES_IMPL.unico.monto, trm), cuota1: trm && copDeUsd(OPCIONES_IMPL.cuota1.monto, trm) };
  }
  const faq = cop ? [FAQ[0], FAQ_PESOS, ...FAQ.slice(1)] : FAQ;
  return (
    <div className="lp brujula">
      <header className="lp-top">
        <Link href="/vsl" aria-label="Conexión">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-3d.png" alt="Conexión" className="lp-top-logo" />
        </Link>
        <a href="#pagar" className="btn lp-top-cta">Asegurar mi inicio</a>
      </header>

      <section className="lp-hero br-hero">
        <p className="eyebrow">Implementación del Sistema de Captación</p>
        <h1 className="lp-h1">Tu sistema de captación, <span className="br-rojo">listo en 30 días</span>. Lo hacemos por ti.</h1>
        <p className="lp-lead">Tú pones el mensaje. Nosotros construimos el camino: video, página, anuncios, medición y tu panel en el celular, con garantía de entrega.</p>
        <ul className="br-datos"><li><span aria-hidden="true">🗓️</span>30 días</li><li><span aria-hidden="true">🛡️</span>Garantía de entrega</li><li><span aria-hidden="true">⏱️</span>Unas 6 horas de tu tiempo</li><li><span aria-hidden="true">💳</span>Pago único o 2 cuotas</li></ul>
        <div className="br-cta"><a className="btn btn-big" href="#pagar">Asegurar mi inicio</a><p className="muted small">USD 1.800 · o 2 cuotas de USD 900 · tarjeta de crédito o débito</p></div>
      </section>

      <section className="lp-sec">
        <h2 className="lp-h2">Tus opciones de pago</h2>
        <div className="br-dos">
          <article className="br-card"><span className="br-ico" aria-hidden="true">💳</span><h3>Pago único <small>USD 1.800</small></h3><p>Un solo pago hoy y queda todo cubierto.</p></article>
          <article className="br-card"><span className="br-ico" aria-hidden="true">🗓️</span><h3>2 cuotas <small>2 × USD 900</small></h3><p>USD 900 hoy para arrancar y USD 900 al día 15 de la implementación. La segunda te llega por WhatsApp con su link de pago.</p></article>
        </div>
        <p className="br-entre"><span aria-hidden="true">🔒</span> <b>Con tarjeta de crédito o débito</b>, desde cualquier país, en el pago seguro de Bold{cop ? ", o en pesos colombianos con Wompi (PSE, Nequi o tarjeta)" : ""}. ¿Prefieres transferencia u otra forma? Escríbenos y lo resolvemos.</p>
      </section>

      <section className="lp-sec">
        <h2 className="lp-h2">Exactamente lo que te entregamos</h2>
        <ul className="br-piezas" style={{ marginTop: 14 }}>{ENTREGABLES.map(([i, t, d]) => <li key={t}><span aria-hidden="true">{i}</span><strong>{t}</strong><small>{d}</small></li>)}</ul>
      </section>

      <section className="lp-sec">
        <h2 className="lp-h2">Cómo trabajamos los 30 días</h2>
        <ol className="lp-pasos">{SEMANAS.map(([s, t, d], n) => <li key={s} className="lp-paso"><span className="lp-paso-n">{n + 1}</span><h3>{t}</h3><p><b>{s}.</b> {d}</p></li>)}</ol>
      </section>

      <section className="lp-sec">
        <div className="br-sello">
          <span aria-hidden="true">🛡️</span>
          <h2 className="lp-h2">Garantía de entrega</h2>
          <p>Si el día 30 no está entregado lo acordado, seguimos trabajando sin costo hasta entregarlo. No prometemos ventas: prometemos ejecutar con excelencia y medir con total transparencia.</p>
        </div>
      </section>

      <section className="lp-sec lp-tray">
        <p className="eyebrow">Quién está detrás · Fernanda Conde y el equipo de Conexión</p>
        <h2 className="lp-h2">He estado detrás de marcas que venden</h2>
        <p className="lp-sub">Producción audiovisual, lanzamientos de más de USD 100.000 en ventas y los sistemas con IA que hoy usamos con nuestros clientes.</p>
        <Clientes clientes={CLIENTES} />
        <div className="marquee marquee-mini" aria-hidden="true">
          <div className="marquee-fila">{[...TRAYECTORIA, ...TRAYECTORIA].map((n, i) => <span key={i} className="marquee-item">{n}<i>●</i></span>)}</div>
        </div>
        <ul className="sr-only">{TRAYECTORIA.map((n) => <li key={n}>{n}</li>)}</ul>
      </section>

      <section className="lp-sec">
        <h2 className="lp-h2">Qué pasa después de pagar</h2>
        <ol className="br-linea">{DESPUES.map(([c, d]) => <li key={c}><strong>{c}</strong><ul><li>{d}</li></ul></li>)}</ol>
      </section>

      <section className="lp-sec">
        <h2 className="lp-h2">Preguntas frecuentes</h2>
        <div className="faq">{faq.map(([p, r]) => <details key={p} className="faq-item"><summary>{p}<span aria-hidden="true" className="faq-mas" /></summary><p>{r}</p></details>)}</div>
      </section>

      <section className="lp-sec im-pagar" id="pagar">
        <p className="eyebrow">Asegura tu inicio</p>
        <h2 className="lp-h2">Elige cómo pagar</h2>
        <p className="lp-lead">Pago seguro en Bold con tarjeta de crédito o débito, desde cualquier país{cop ? ", o en pesos colombianos con Wompi" : ""}. Recibes el comprobante en tu correo.</p>
        <div className="im-pagar-caja"><FormImplementacion cop={cop} /></div>
      </section>

      <footer className="lp-foot">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-3d.png" alt="Conexión" />
        <nav className="lp-legal" aria-label="Legal"><Link href="/privacidad">Privacidad</Link><Link href="/terminos">Términos</Link></nav>
      </footer>
    </div>
  );
}

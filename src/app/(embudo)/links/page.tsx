import type { Metadata } from "next";
import { CLIENTES } from "@/lib/autoridad";

// Link de la bio de Instagram de Fernanda (conexionteam.app/links): ALMA, Consejo Real, Conexión y WhatsApp en un solo enlace.
// Cada botón lleva UTMs (instagram / bio / links) para que la venta se atribuya en cada embudo, y un data-evento
// que el Rastreo registra en embudo_eventos (links_vista, links_alma, links_consejo, links_conexion, links_whatsapp).
// Los resultados se ven en Panel → Analítica → «Link de la bio».
// Foto de perfil: cuadro del reel de liderazgo de Fernanda (public/fer-perfil.jpg). Caras de clientes: src/lib/autoridad.ts.

export const metadata: Metadata = {
  title: "Fernanda Conde · Conexión",
  description: "Estratega digital y productora audiovisual. ALMA, Consejo Real y Conexión: todo en un solo lugar.",
  robots: { index: false },
  openGraph: {
    title: "Fernanda Conde · Conexión",
    description: "Estratega digital y productora audiovisual. ALMA, Consejo Real y Conexión.",
    images: ["/fer-perfil.jpg"],
  },
};

const UTM = "utm_source=instagram&utm_medium=bio&utm_campaign=links";
const WHATSAPP = "https://wa.me/573044166768?text=" + encodeURIComponent("Hola Fer, vengo de tu Instagram 👋");

const LINKS = [
  {
    evento: "links_alma",
    href: `/workshop?${UTM}&utm_content=alma`,
    etiqueta: "Curso",
    titulo: "ALMA · Dale ALMA a tu negocio con IA",
    texto: "Arma con Claude tu equipo de marketing, tu página que cobra y tu CRM en el celular.",
    clase: "lk-alma",
  },
  {
    evento: "links_consejo",
    href: `/consejo-real?${UTM}&utm_content=consejo`,
    etiqueta: "Consultoría 1 a 1",
    titulo: "Consejo Real · Estrategia de marca y ventas",
    texto: "Dos sesiones conmigo: revisamos tu camino de venta y tu pauta, y sales con todo hecho.",
    clase: "lk-consejo",
  },
  {
    evento: "links_conexion",
    href: `/vsl?${UTM}&utm_content=conexion`,
    etiqueta: "Agencia",
    titulo: "Conexión · Te lo implementamos",
    texto: "Tu sistema de captación con IA: página, embudo, panel, videos y campañas.",
    clase: "lk-conexion",
  },
];

export default function LinksPage() {
  const caras = CLIENTES.slice(0, 5);
  return (
    <main className="lk">
      <header className="lk-tope">
        <div className="lk-foto">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/fer-perfil.jpg" alt="Fernanda Conde" width={112} height={112} />
          <span className="lk-sello">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-c-mark.png" alt="Conexión" width={22} height={22} />
          </span>
        </div>
        <h1 className="lk-nombre">Fernanda Conde</h1>
        <p className="lk-bio">Estratega digital y productora audiovisual</p>
        <ul className="lk-datos">
          <li>+7 años en marketing</li>
          <li>Estudié cine</li>
          <li>Fundadora de Conexión</li>
        </ul>
      </header>

      <section className="lk-prueba" aria-label="Han trabajado con Conexión">
        <div className="lk-caras">
          {caras.map((c) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={c.nombre} src={c.foto} alt={c.nombre} width={34} height={34} loading="lazy" />
          ))}
        </div>
        <p>
          <strong>Han trabajado con Conexión</strong> psicólogas, médicos y marcas personales.
        </p>
      </section>

      <ul className="lk-lista">
        {LINKS.map((l) => (
          <li key={l.evento}>
            <a href={l.href} className={`lk-boton ${l.clase}`} data-evento={l.evento}>
              <span className="lk-etiqueta">{l.etiqueta}</span>
              <strong>{l.titulo}</strong>
              <span className="lk-texto">{l.texto}</span>
              <span className="lk-flecha" aria-hidden="true">→</span>
            </a>
          </li>
        ))}
      </ul>

      <a href={WHATSAPP} className="lk-wa" data-evento="links_whatsapp" target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.6-.3Z" />
        </svg>
        Escríbeme por WhatsApp
      </a>

      <footer className="lk-pie">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-3d.png" alt="Conexión" width={96} height={96} loading="lazy" />
        <span>conexionteam.app</span>
      </footer>
    </main>
  );
}

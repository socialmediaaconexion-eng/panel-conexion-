import type { Metadata } from "next";

// Link de la bio de Instagram de Fernanda (conexionteam.app/links): ALMA, Conexión y Consejo Real en un solo enlace.
// Cada botón lleva UTMs (instagram / bio / links) para que la venta se atribuya en cada embudo, y un data-evento
// que el Rastreo registra en embudo_eventos (links_vista, links_alma, links_conexion, links_consejo).
// Los resultados se ven en Panel → Analítica → «Link de la bio».

export const metadata: Metadata = {
  title: "Fernanda Conde · Conexión",
  description: "ALMA, Consejo Real y Conexión: todo en un solo lugar.",
  robots: { index: false },
};

const UTM = "utm_source=instagram&utm_medium=bio&utm_campaign=links";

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
  return (
    <main className="lk">
      <div className="lk-tope">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-3d.png" alt="Conexión" className="lk-logo" width={84} height={84} />
        <h1 className="lk-nombre">Fernanda Conde</h1>
        <p className="lk-bio">Marketing con IA para marcas personales · Conexión</p>
      </div>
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
      <p className="lk-pie">conexionteam.app</p>
    </main>
  );
}

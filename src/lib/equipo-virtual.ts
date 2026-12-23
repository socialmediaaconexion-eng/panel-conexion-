// Equipo virtual: los agentes de IA que trabajan con Fer. La clave es el nombre del agente en Claude Code.
export const AGENTES: { clave: string; nombre: string; hace: string }[] = [
  { clave: "launch-manager", nombre: "Launch manager", hace: "Lleva el tablero y te dice qué te toca hoy." },
  { clave: "estratega-digital", nombre: "Estratega digital", hace: "Estrategia de comunicación, guiones, copy y correos." },
  { clave: "estratega-producto", nombre: "Estratega de producto", hace: "Ofertas, precios y propuestas." },
  { clave: "estratega-campanas", nombre: "Estratega de campañas", hace: "Pauta en Meta: plan, revisión y presupuesto." },
  { clave: "investigador-mercado", nombre: "Investigador de mercado", hace: "Referentes, competencia y tendencias de ofertas." },
  { clave: "constructor-embudos", nombre: "Constructor de embudos", hace: "Landings, pagos, cursos con login y paneles." },
  { clave: "revisor-paginas", nombre: "Revisor de páginas", hace: "Prueba las páginas y lista qué corregir." },
  { clave: "guionista-grabacion", nombre: "Guionista", hace: "Guiones y sesiones de grabación." },
  { clave: "investigador-video", nombre: "Investigador de video", hace: "Plan de edición y referencias." },
  { clave: "editor-video", nombre: "Editor de video", hace: "Cortes, subtítulos, gráficos y música." },
  { clave: "pm-video", nombre: "Revisor de video", hace: "Pone nota y aprueba o devuelve cada video." },
  { clave: "productor-contenidos", nombre: "Productor de contenidos", hace: "Produce las piezas del plan de contenidos." },
  { clave: "reels-tendencia", nombre: "Reels en tendencia", hace: "Busca formatos que funcionan y los adapta." },
  { clave: "community-manager", nombre: "Community manager", hace: "Programa lo aprobado y mide resultados." },
  { clave: "branding", nombre: "Branding", hace: "Logos, manuales de marca y papelería." },
  { clave: "retocador-fotos", nombre: "Retocador de fotos", hace: "Retoque editorial para redes y web." },
];

/** Nombre para mostrar; Fer y los clientes quedan igual. */
export const nombreDe = (quien: string) => AGENTES.find((a) => a.clave === quien)?.nombre ?? quien;

// Menú del panel, ordenado por tareas. Lo usan la barra lateral (computador) y la hoja «Más» (celular).
// gestor: true = solo admin, manager o asignador (las páginas lo vuelven a exigir con requireGestor).
export type ItemMenu = { href: string; label: string; gestor?: boolean; ver?: string };
export type GrupoMenu = { titulo: string | null; items: ItemMenu[] };

export const MENU: GrupoMenu[] = [
  { titulo: null, items: [{ href: "/panel", label: "Inicio" }] },
  {
    titulo: "Clientes",
    items: [
      { href: "/panel/clientes", label: "Todos los clientes", gestor: true },
      { href: "/panel/clientes", ver: "adriana", label: "Adriana", gestor: true },
      { href: "/panel/clientes", ver: "elizabet", label: "Elizabet", gestor: true },
      { href: "/panel/clientes", ver: "alex", label: "Alex", gestor: true },
      { href: "/panel/clientes", ver: "abraham", label: "Abraham", gestor: true },
      { href: "/panel/clientes", ver: "fredy", label: "Fredy", gestor: true },
      { href: "/panel/clientes", ver: "francisco", label: "Francisco", gestor: true },
      { href: "/panel/equipo-virtual", label: "Equipo virtual", gestor: true },
    ],
  },
  {
    titulo: "Ventas",
    items: [
      { href: "/panel/prospectos", label: "Prospectos" },
      { href: "/panel/leads", label: "Leads" },
      { href: "/panel/citas", label: "Citas" },
      { href: "/panel/ventas", label: "Ventas", gestor: true },
      { href: "/panel/cobros", label: "Cobros", gestor: true },
      { href: "/panel/cotizaciones", label: "Cotizaciones", gestor: true },
      { href: "/panel/analitica", label: "Analítica", gestor: true },
    ],
  },
  {
    titulo: "Productos",
    items: [
      { href: "/panel/workshop", label: "Workshops", gestor: true },
      // Los pagos del Consejo Real entran en `cobros` (concepto «Consejo Real»): es Cobros filtrado.
      { href: "/panel/cobros", ver: "consejo", label: "Consejo Real", gestor: true },
    ],
  },
  {
    titulo: "Marca",
    items: [{ href: "/panel/contenidos", label: "Contenidos", gestor: true }],
  },
  {
    titulo: "Equipo",
    items: [
      { href: "/panel/horarios", label: "Horarios" },
      { href: "/panel/soporte", label: "Soporte" },
      { href: "/panel/equipo", label: "Equipo", gestor: true },
      { href: "/panel/comisiones", label: "Comisiones", gestor: true },
      { href: "/panel/cuenta", label: "Mi cuenta" },
    ],
  },
];

export const menuPara = (esGestor: boolean): GrupoMenu[] =>
  MENU.map((g) => ({ ...g, items: g.items.filter((i) => !i.gestor || esGestor) })).filter((g) => g.items.length > 0);

export const urlItem = (i: ItemMenu) => (i.ver ? `${i.href}?ver=${i.ver}` : i.href);

// ¿Este ítem es la página abierta? Inicio solo en /panel exacto; un ítem con ?ver solo con ese filtro.
export function itemActivo(i: ItemMenu, path: string, ver: string | null) {
  const enRuta = i.href === "/panel" ? path === "/panel" : path === i.href || path.startsWith(i.href + "/");
  if (!enRuta) return false;
  const hermanos = MENU.flatMap((g) => g.items).filter((x) => x.href === i.href);
  if (hermanos.length === 1) return true;
  return (i.ver ?? null) === (ver || null);
}

// Título de la página abierta (barra superior del celular).
export function tituloDe(path: string, ver: string | null) {
  const todos = MENU.flatMap((g) => g.items);
  return todos.find((i) => itemActivo(i, path, ver))?.label ?? "Panel";
}

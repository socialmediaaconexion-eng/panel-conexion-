import type { Metadata } from "next";
import { configCurso } from "@/lib/cursos-embudo";
import { PaginaComprar } from "@/components/workshop/pagina-comprar";
import { Icono } from "@/components/workshop/icono";
import { comprarMachineContent } from "./actions";

export const metadata: Metadata = {
  title: "Machine Content | LLAMAH",
  description: "Ordena, edita, revisa y publica tu contenido con tu propio equipo de asistentes.",
  robots: { index: false },
};
export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ moneda?: string }> };

export default async function ComprarMachineContent({ searchParams }: Props) {
  const { moneda } = await searchParams;
  return <PaginaComprar cfg={configCurso("machine-content")} accion={comprarMachineContent} moneda={moneda} resumen={Resumen} />;
}

// Solo lo que hoy está dentro del curso.
function Resumen({ lecciones, meses }: { lecciones: number; meses: number | null }) {
  return (
    <aside className="ws-resumen-oferta" aria-label="Lo que incluye Machine Content">
      <p className="ws-resumen-tag">Incluye</p>
      <ul>
        {[
          `${lecciones} lecciones cortas, clic por clic`,
          "5 asistentes para descargar: ordenar, editar, animar, revisar y publicar",
          "Tu guía de marca en PDF: colores, letras y texturas",
          "6 estilos de diseño y 4 de subtítulos",
          "El test para descubrir tu arquetipo",
          "Los mensajes listos para pegarle a Claude",
          `${meses ?? 12} meses de acceso, también desde tu celular`,
        ].map((x) => <li key={x}><Icono nombre="check" tamano={18} />{x}</li>)}
      </ul>
      <p><Icono nombre="laptop" tamano={18} />Necesitas un computador con Windows o Mac y un plan de pago de Claude, que se paga aparte.</p>
      <p><Icono nombre="shield-check" tamano={18} />{configCurso("machine-content").garantia}</p>
    </aside>
  );
}

import Link from "next/link";
import { fecha } from "@/lib/format";
import { tieneRecursos, type AreaAlumno, type BonoAlumno, type ClinicaAlumno } from "@/lib/area-alumno";
import type { LeccionPlano, ModuloPlano } from "@/lib/curso-alumno";
import { TusBonos } from "./tus-bonos";
import { Clinica } from "./clinica";
import { TarjetaCierre } from "./tarjeta-cierre";
import { Instalar } from "@/components/workshop/instalar";

type Props = {
  titulo: string;
  descripcion: string | null;
  area: AreaAlumno | null;          // null = curso sin área propia (HOY SÍ): solo temario y progreso
  bonos: BonoAlumno[];
  clinica: ClinicaAlumno | null;
  activa: boolean;
  vencida: boolean;
  venceAt: string | null;
  hechas: number;
  total: number;
  siguiente: LeccionPlano | null;
  modulos: ModuloPlano[];
  hrefLeccion: (l: LeccionPlano) => string;
  rutaLanding: string;
  volver: { href: string; texto: string } | null;
  demo?: boolean;
};

// «2 h 45 min», «45 min»: duración total del curso para la portada.
const duracion = (min: number) => (min >= 60 ? `${Math.floor(min / 60)} h${min % 60 ? ` ${min % 60} min` : ""}` : `${min} min`);

// Portada del curso (la misma en el área del alumno y en la demo): promesa, progreso, «Continuar donde quedaste»,
// módulos en orden con su entregable, bonos, clínica en vivo y la tarjeta de implementación.
export function PortadaCurso(p: Props) {
  const pct = p.total ? Math.round((p.hechas / p.total) * 100) : 0;
  const modulosNumerados = p.modulos.filter((m) => m.numerado).length;
  const minutos = p.modulos.reduce((t, m) => t + m.lecciones.reduce((s, l) => s + (l.duracion_min ?? 0), 0), 0);
  let n = 0;

  return (
    <>
      {p.volver && <Link href={p.volver.href} className="alu-volver">← {p.volver.texto}</Link>}
      <div className={`alu-portada-wrap${p.area ? " con-area" : ""}`}>
        <header className="alu-portada">
          {p.area && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src="/llamah/logo.svg" alt="LLAMAH" className="alu-portada-logo" />
          )}
          <h1 className="alu-h1">{p.titulo}</h1>
          {(p.area?.promesa || p.descripcion) && <p className="alu-promesa">{p.area?.promesa ?? p.descripcion}</p>}
          {p.area && p.total > 0 && (
            <ul className="alu-datos" aria-label="Lo que tiene el curso">
              <li><strong>{p.total}</strong> lecciones cortas</li>
              {modulosNumerados > 0 && <li><strong>{modulosNumerados}</strong> módulos</li>}
              {minutos > 0 && <li><strong>{duracion(minutos)}</strong> en total</li>}
            </ul>
          )}
        </header>

        {p.activa ? (
          <section className="alu-card alu-avance" aria-label="Tu progreso">
            <div className="alu-avance-cab">
              <span><strong>{p.hechas}</strong> de {p.total} lecciones vistas</span>
              <span className="alu-avance-pct">{pct}%</span>
            </div>
            <div className="alu-progreso" role="progressbar" aria-valuenow={p.hechas} aria-valuemin={0} aria-valuemax={p.total} aria-label={`Progreso: ${p.hechas} de ${p.total} lecciones`}>
              <span style={{ width: `${pct}%` }} />
            </div>
            {p.siguiente && (
              <>
                <Link href={p.hrefLeccion(p.siguiente)} className="btn alu-btn-full">{p.hechas ? "Continuar donde quedaste" : "Empezar el curso"}</Link>
                <p className="alu-sigue"><span>Lo que sigue</span> Lección {p.siguiente.numero} · {p.siguiente.titulo}</p>
              </>
            )}
            {p.venceAt && <p className="muted small" style={{ margin: 0 }}>Tienes acceso hasta el {fecha(p.venceAt)}</p>}
          </section>
        ) : (
          <div className="alu-card alu-vacio">
            <strong>{p.vencida ? "Tu acceso a este curso venció" : "Este curso no está activo en tu cuenta"}</strong>
            <p className="muted">{p.vencida ? "Escríbenos si quieres renovarlo. Mientras tanto puedes ver las lecciones de vista previa." : "Puedes ver las lecciones de vista previa. Para ver todo, compra el curso."}</p>
            {!p.vencida && <Link href={p.rutaLanding} className="btn">Ver el taller</Link>}
          </div>
        )}
      </div>

      {p.activa && !p.demo && <Instalar tarjeta />}

      {p.activa && p.area && p.hechas === 0 && (
        <section className="alu-card alu-bienvenida" aria-label="Bienvenida">
          <p className="eyebrow" style={{ margin: 0 }}>Te damos la bienvenida</p>
          <p style={{ margin: 0 }}>{p.area.bienvenida}</p>
          {!p.demo && (
            <p className="muted small" style={{ margin: 0 }}>
              Si quieres, cambia la contraseña que te enviamos por una que recuerdes: <Link href="/curso/nueva-clave">cambiar contraseña</Link>.
            </p>
          )}
        </section>
      )}

      <section className="alu-seccion" aria-labelledby="modulos">
        <div className="alu-seccion-cab">
          <h2 id="modulos" className="alu-h2">Tus módulos</h2>
          <p className="muted small" style={{ margin: 0 }}>Velos en orden. Cada módulo termina con algo tuyo construido.</p>
        </div>
        <ol className="alu-modulos">
          {p.modulos.map((m) => {
            const num = m.numerado ? ++n : null;
            const vistas = m.lecciones.filter((l) => l.vista).length;
            return (
              <li key={m.id} className="alu-card">
                <div className="alu-mod-cab">
                  <span className={`ws-num${m.letra ? " con-letra" : ""}${num ? "" : " sin-numero"}`} aria-hidden="true">{m.letra ?? num ?? "✦"}</span>
                  <div className="alu-mod-txt">
                    {num && <span className="alu-mod-n">Módulo {num}</span>}
                    <strong>{m.titulo}</strong>
                    {m.descripcion && <p className="muted small" style={{ margin: 0 }}>{m.descripcion}</p>}
                  </div>
                  {p.activa && m.lecciones.length > 0 && (
                    <span className={`alu-mod-avance${vistas === m.lecciones.length ? " completo" : ""}`} aria-label={`${vistas} de ${m.lecciones.length} lecciones vistas`}>
                      {vistas === m.lecciones.length ? "✓" : `${vistas}/${m.lecciones.length}`}
                    </span>
                  )}
                </div>
                <ul className="alu-lecciones">
                  {m.lecciones.map((l) => {
                    const actual = p.activa && p.siguiente?.id === l.id && p.hechas > 0;
                    const recursos = tieneRecursos(p.area, l.moduloOrden, l.orden);
                    return (
                      <li key={l.id}>
                        {l.bloqueada ? (
                          <span className="alu-lec bloqueada">
                            <span className="alu-ico" aria-hidden="true">🔒</span>
                            <span>{l.titulo}<span className="sr-only"> (bloqueada)</span></span>
                          </span>
                        ) : (
                          <Link href={p.hrefLeccion(l)} className={`alu-lec${l.vista ? " vista" : ""}${actual ? " actual" : ""}`} aria-current={actual ? "step" : undefined}>
                            <span className="alu-ico" aria-hidden="true">{l.vista ? "✓" : l.numero}</span>
                            <span>
                              {l.titulo}
                              {l.vista && <span className="sr-only"> (vista)</span>}
                              {!p.activa && l.vista_previa && <span className="pill ws-gratis">Vista previa</span>}
                              {recursos && <span className="pill alu-pill-rec">Recursos</span>}
                            </span>
                            {l.duracion_min ? <span className="muted small">{l.duracion_min} min</span> : <span />}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                  {m.lecciones.length === 0 && <li className="muted small">Lecciones muy pronto.</li>}
                </ul>
                {m.entregable && <p className="alu-entregable"><strong>Terminas con:</strong> {m.entregable}</p>}
              </li>
            );
          })}
        </ol>
      </section>

      {p.activa && <TusBonos bonos={p.bonos} />}
      {p.activa && p.clinica && <Clinica clinica={p.clinica} demo={p.demo} />}
      {p.activa && p.area && <TarjetaCierre cierre={p.area.cierre} />}
    </>
  );
}

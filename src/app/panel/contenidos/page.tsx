import { requireGestor } from "@/lib/auth";
import { CONTENIDOS, ESTADOS, PILARES } from "@/lib/contenidos";

export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ pilar?: string }> };

// Plan de contenidos de Conexión: los 30 reels de motion con su chispa, su valor y las tomas de apoyo.
export default async function Contenidos({ searchParams }: Props) {
  await requireGestor();
  const { pilar } = await searchParams;
  const lista = pilar ? CONTENIDOS.filter((c) => c.pilar === pilar) : CONTENIDOS;
  const hechos = CONTENIDOS.filter((c) => c.estado === "hecho");
  const semana1 = CONTENIDOS.filter((c) => c.estado === "semana1").length;
  const nombrePilar = (s: string) => PILARES.find((p) => p.slug === s)?.nombre ?? s;

  return (
    <>
      <h1>Contenidos</h1>
      <p className="muted" style={{ marginTop: 0 }}>
        30 reels de motion para Conexión: valor, chispa y tomas reales de la trayectoria. Estilo aprobado el 11-dic.
      </p>

      <div className="grid" style={{ margin: "14px 0" }}>
        <div className="card"><div className="muted small">Plan</div><div className="cont-num">30</div></div>
        <div className="card"><div className="muted small">Hechos</div><div className="cont-num">{hechos.length}</div></div>
        <div className="card"><div className="muted small">Semana 1</div><div className="cont-num">{semana1}</div></div>
      </div>

      {hechos.filter((c) => c.video).map((c) => (
        <div key={c.n} className="card cont-destacado">
          <video src={c.video} controls playsInline preload="metadata" className="cont-video" />
          <div>
            <span className="pill good">Hecho · #{c.n}</span>
            <h2 style={{ marginTop: 10 }}>{c.gancho}</h2>
            <p><strong>Chispa:</strong> {c.chispa}</p>
            <p><strong>Valor:</strong> {c.valor}</p>
            <a href={c.video} download className="pill red">Descargar MP4</a>
          </div>
        </div>
      ))}

      <div className="row" style={{ margin: "18px 0 12px", flexWrap: "wrap", gap: 8 }}>
        <a href="/panel/contenidos" className={`pill ${!pilar ? "red" : ""}`}>Todos</a>
        {PILARES.map((p) => (
          <a key={p.slug} href={`/panel/contenidos?pilar=${p.slug}`} className={`pill ${pilar === p.slug ? "red" : ""}`}>{p.nombre}</a>
        ))}
      </div>

      <div className="cont-grid">
        {lista.map((c) => (
          <article key={c.n} className="card cont-card">
            <div className="row" style={{ justifyContent: "space-between", gap: 8 }}>
              <span className="cont-n">#{c.n}</span>
              <span className={`pill ${ESTADOS[c.estado].clase}`}>{ESTADOS[c.estado].label}</span>
            </div>
            <div className="muted small" style={{ marginTop: 6 }}>{nombrePilar(c.pilar)}</div>
            <h3 className="cont-gancho">{c.gancho}</h3>
            <p className="small"><strong>Chispa:</strong> {c.chispa}</p>
            <p className="small"><strong>Valor:</strong> {c.valor}</p>
            <p className="small muted"><strong>Tomas:</strong> {c.tomas}</p>
          </article>
        ))}
      </div>
    </>
  );
}

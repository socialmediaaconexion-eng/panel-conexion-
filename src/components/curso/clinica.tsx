import type { ClinicaAlumno } from "@/lib/area-alumno";

// «Clínica ALMA en vivo»: una vez al mes, 60 min. Fecha y enlace en WORKSHOP.clinica; sin fecha, aviso por correo.
export function Clinica({ clinica, demo = false }: { clinica: ClinicaAlumno; demo?: boolean }) {
  return (
    <section className="alu-card alu-clinica" aria-labelledby="clinica">
      <span className="alu-tag">En vivo</span>
      <h2 id="clinica">{clinica.titulo}</h2>
      <p className="muted">{clinica.texto}</p>
      {clinica.fecha
        ? <p className="alu-clinica-fecha"><span aria-hidden="true">📅</span> Próxima clínica: <strong>{clinica.fecha}</strong></p>
        : null}
      {clinica.enlace && !demo
        ? <a href={clinica.enlace} target="_blank" rel="noopener noreferrer" className="btn">Entrar a la clínica</a>
        : clinica.aviso && <p className="alu-clinica-aviso">{clinica.aviso}</p>}
    </section>
  );
}

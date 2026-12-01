import { requireGestor } from "@/lib/auth";
import { ActionForm } from "@/components/action-form";
import { BotonEnviar } from "@/components/boton-enviar";
import { agregarMiembro, actualizarMiembro } from "./actions";

const ROL: Record<string, string> = { admin: "Admin", manager: "Manager", vendedor: "Vendedor" };
const TIPO: Record<string, string> = { closer: "Closer", setter: "Setter" };

export default async function EquipoPage() {
  const { seller, supabase } = await requireGestor();
  const esAdmin = seller.rol === "admin";
  const { data: equipo } = await supabase.from("sellers").select("*").order("activo", { ascending: false }).order("nombre");

  return (
    <>
      <h1>Equipo</h1>
      <p className="muted">
        Solo los vendedores activos con rol «Vendedor» reciben leads automáticos. Los setters contactan; cuando un lead
        suyo agenda, la cita pasa a un closer libre. «Puede reasignar» permite mover leads entre vendedores.
      </p>
      {esAdmin && <div className="acciones-pagina"><a href="#nuevo-miembro" className="btn">Agregar miembro</a></div>}

      {esAdmin ? (
        <div className="miembros">
          {(equipo ?? []).map((s) => (
            <form key={s.id} action={actualizarMiembro.bind(null, s.id)} className="card miembro">
              <div className="miembro-cab">
                <div><strong>{s.nombre}</strong><div className="muted small">{s.email}</div></div>
                {s.activo ? <span className="pill good">Activo</span> : <span className="pill">Inactivo</span>}
              </div>
              <div className="miembro-campos">
                <label>Rol
                  <select name="rol" defaultValue={s.rol}>
                    <option value="admin">Admin</option><option value="manager">Manager</option><option value="vendedor">Vendedor</option>
                  </select>
                </label>
                <label>Tipo
                  <select name="tipo" defaultValue={s.tipo}>
                    <option value="closer">Closer</option><option value="setter">Setter</option>
                  </select>
                </label>
                <label>WhatsApp<input name="whatsapp" defaultValue={s.whatsapp ?? ""} placeholder="+57 300 000 0000" /></label>
                <label>Link de Google Meet<input name="link_reunion" defaultValue={s.link_reunion ?? ""} placeholder="https://meet.google.com/..." /></label>
              </div>
              <div className="miembro-pie">
                <label className="check"><input type="checkbox" name="es_asignador" defaultChecked={s.es_asignador} /> Puede reasignar leads</label>
                <label className="check"><input type="checkbox" name="activo" defaultChecked={s.activo} /> Activo</label>
                <BotonEnviar>Guardar cambios</BotonEnviar>
              </div>
            </form>
          ))}
        </div>
      ) : (
        <div className="table-wrap tarjetas" style={{ marginTop: 14 }}><table>
          <thead><tr><th>Nombre</th><th>Correo</th><th>Rol</th><th>Tipo</th><th>Puede reasignar</th><th>Activo</th></tr></thead>
          <tbody>{(equipo ?? []).map((s) => (
            <tr key={s.id}>
              <td>{s.nombre}</td>
              <td data-label="Correo">{s.email}</td>
              <td data-label="Rol">{ROL[s.rol] ?? s.rol}</td>
              <td data-label="Tipo">{TIPO[s.tipo] ?? s.tipo}</td>
              <td data-label="Reasigna">{s.es_asignador ? "Sí" : "No"}</td>
              <td data-label="Estado">{s.activo ? <span className="pill good">Activo</span> : <span className="pill">Inactivo</span>}</td>
            </tr>
          ))}</tbody>
        </table></div>
      )}

      {esAdmin && (
        <>
          <h2 id="nuevo-miembro">Agregar miembro</h2>
          <ActionForm action={agregarMiembro} submit="Crear acceso">
            <label htmlFor="m-nombre">Nombre<input id="m-nombre" name="nombre" required /></label>
            <label htmlFor="m-email">Correo<input id="m-email" name="email" type="email" required /></label>
            <label htmlFor="m-pass">Contraseña inicial (mínimo 8)<input id="m-pass" name="password" type="text" minLength={8} required /></label>
            <label htmlFor="m-wa">WhatsApp (con código de país)<input id="m-wa" name="whatsapp" placeholder="+57 300 000 0000" /></label>
            <label htmlFor="m-meet">Link fijo de Google Meet<input id="m-meet" name="link_reunion" type="url" placeholder="https://meet.google.com/abc-defg-hij" /></label>
            <label htmlFor="m-rol">Rol
              <select id="m-rol" name="rol" defaultValue="vendedor"><option value="vendedor">Vendedor</option><option value="manager">Manager</option><option value="admin">Admin</option></select>
            </label>
            <label htmlFor="m-tipo">Tipo
              <select id="m-tipo" name="tipo" defaultValue="closer"><option value="closer">Closer</option><option value="setter">Setter</option></select>
            </label>
            <label className="check"><input type="checkbox" name="es_asignador" /> Puede reasignar leads</label>
          </ActionForm>
        </>
      )}
    </>
  );
}

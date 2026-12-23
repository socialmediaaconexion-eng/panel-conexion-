import { ActionForm } from "@/components/action-form";
import { requireSeller } from "@/lib/auth";
import { cambiarClave } from "./actions";

export default async function MiCuenta() {
  const { seller } = await requireSeller();
  return (
    <>
      <h1>Mi cuenta</h1>
      <p className="muted" style={{ marginTop: 0 }}>{seller.nombre} · {seller.email}</p>
      <h2>Cambiar contraseña</h2>
      <ActionForm action={cambiarClave} submit="Guardar contraseña">
        <label htmlFor="c-actual">Contraseña actual<input id="c-actual" name="actual" type="password" autoComplete="current-password" required /></label>
        <label htmlFor="c-nueva">Contraseña nueva (mínimo 8)<input id="c-nueva" name="nueva" type="password" autoComplete="new-password" minLength={8} required /></label>
        <label htmlFor="c-repetir">Repite la contraseña nueva<input id="c-repetir" name="repetir" type="password" autoComplete="new-password" minLength={8} required /></label>
      </ActionForm>
    </>
  );
}

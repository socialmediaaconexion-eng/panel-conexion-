"use client";

import { useActionState, useState, type ReactNode } from "react";
import { entrarCurso, recuperarClave } from "./actions";

// Formulario del login del alumno: «Entrar» y «Olvidé mi contraseña». El título cambia con el modo para que
// quede claro qué se está haciendo; `avisos` son los mensajes del servidor (enlace vencido, sesión del equipo…).
export function LoginCursoForm({ avisos }: { avisos?: ReactNode }) {
  const [modo, setModo] = useState<"entrar" | "recuperar">("entrar");
  const [ver, setVer] = useState(false);
  const [estado, entrar, entrando] = useActionState(entrarCurso, null);
  const [rec, recuperar, enviando] = useActionState(recuperarClave, null);

  if (modo === "recuperar") {
    return (
      <>
        <div className="alu-login-cab">
          <p className="eyebrow" style={{ margin: 0 }}>Olvidé mi contraseña</p>
          <h1>Crea una contraseña nueva</h1>
          <p className="muted" style={{ margin: 0 }}>Escribe el correo con el que compraste. Te enviamos un enlace para crear una contraseña nueva.</p>
        </div>
        {avisos}
        <form action={recuperar} className="stack">
          <label htmlFor="r-email">Correo
            <input id="r-email" name="email" type="email" required autoComplete="email" inputMode="email" autoCapitalize="none" spellCheck={false} placeholder="tucorreo@ejemplo.com" />
          </label>
          {rec?.error && <div className="alert error" role="alert">{rec.error}</div>}
          {rec?.ok && <div className="alert ok" role="status">{rec.ok}</div>}
          <button type="submit" disabled={enviando}>{enviando ? "Enviando…" : "Enviarme el enlace"}</button>
          <button type="button" className="alu-link" onClick={() => setModo("entrar")}>← Volver a entrar</button>
        </form>
      </>
    );
  }

  return (
    <>
      <div className="alu-login-cab">
        <p className="eyebrow" style={{ margin: 0 }}>Área de alumnos</p>
        <h1>Entra a tu curso</h1>
        <p className="muted" style={{ margin: 0 }}>Usa el correo con el que compraste y la contraseña que te llegó por correo.</p>
      </div>
      {avisos}
      <form action={entrar} className="stack">
        <label htmlFor="email">Correo
          <input id="email" name="email" type="email" required autoComplete="email" inputMode="email" autoCapitalize="none" spellCheck={false} placeholder="tucorreo@ejemplo.com" />
        </label>
        <label htmlFor="password">Contraseña
          <span className="alu-clave">
            <input id="password" name="password" type={ver ? "text" : "password"} required autoComplete="current-password" />
            <button type="button" className="alu-clave-ver" onClick={() => setVer(!ver)} aria-pressed={ver} aria-label={ver ? "Ocultar contraseña" : "Mostrar contraseña"}>{ver ? "Ocultar" : "Ver"}</button>
          </span>
        </label>
        {estado?.error && <div className="alert error" role="alert">{estado.error}</div>}
        <button type="submit" disabled={entrando}>{entrando ? "Entrando…" : "Entrar a mi curso"}</button>
        <button type="button" className="alu-link" onClick={() => setModo("recuperar")}>Olvidé mi contraseña</button>
      </form>
    </>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useActionState, useState } from "react";
import type { EstadoCred } from "./actions";
import { BotonConfirmar } from "@/components/boton-confirmar";

const SECCIONES = [
  { href: "/panel/workshop", label: "Ventas e inscripciones" },
  { href: "/panel/workshop/alumnos", label: "Alumnos" },
  { href: "/panel/workshop/embudo", label: "Embudo" },
  { href: "/panel/workshop/contenido", label: "Contenido" },
  { href: "/panel/workshop/espera", label: "Lista de espera" },
];

export function SubNav() {
  const path = usePathname();
  return (
    <nav className="filtros ws-subnav" aria-label="Secciones de Workshops">
      {SECCIONES.map((s) => (
        <Link key={s.href} href={s.href} className={`pill ${path === s.href ? "red" : ""}`} aria-current={path === s.href ? "page" : undefined}>{s.label}</Link>
      ))}
    </nav>
  );
}

function Copiar({ texto, label }: { texto: string; label: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button type="button" className="ghost small" onClick={async () => {
      try { await navigator.clipboard.writeText(texto); setOk(true); setTimeout(() => setOk(false), 1800); } catch { window.prompt("Copia:", texto); }
    }}>{ok ? "Copiado ✓" : label}</button>
  );
}

// Formulario que muestra las credenciales creadas para copiarlas o mandarlas por WhatsApp.
export function CredForm({ action, submit, children, className = "stack", fantasma = false }: {
  action: (prev: EstadoCred, f: FormData) => Promise<EstadoCred>;
  submit: string; children?: React.ReactNode; className?: string; fantasma?: boolean;
}) {
  const [st, formAction, pending] = useActionState(action, null);
  const c = st?.credenciales;
  const mensaje = c ? `Hola, este es tu acceso a ${c.curso ?? "ALMA by Conexión"}:\n${c.url}\nUsuario: ${c.correo}\n${c.clave ? `Contraseña: ${c.clave}\n(Cámbiala al entrar: menú → Cambiar contraseña)` : "Contraseña: la que ya tienes (si no la recuerdas, toca «Olvidé mi contraseña»)."}` : "";
  const wa = c && st?.whatsapp ? `https://wa.me/${st.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(mensaje)}` : null;
  return (
    <form action={formAction} className={className}>
      {children}
      <button type="submit" className={fantasma ? "ghost small" : undefined} disabled={pending} aria-busy={pending}>{pending ? "Procesando…" : submit}</button>
      {st?.error && <div className="alert error" role="alert">{st.error}</div>}
      {st?.ok && !c && <div className="alert ok" role="status">{st.ok}</div>}
      {c && (
        <div className="alert ok ws-cred" role="status">
          <strong>{st?.ok}</strong>
          <div>Entrar: <code>{c.url}</code></div>
          <div>Usuario: <code>{c.correo}</code></div>
          <div>Contraseña: {c.clave ? <code>{c.clave}</code> : <em>la que el alumno ya tenía</em>}</div>
          <div className="muted small">Correo: {c.envio}</div>
          <div className="row" style={{ gap: 6, marginTop: 6 }}>
            <Copiar texto={mensaje} label="Copiar credenciales" />
            {wa && <a className="btn ghost small" href={wa} target="_blank" rel="noopener">Enviar por WhatsApp</a>}
          </div>
        </div>
      )}
    </form>
  );
}

// Botón de un formulario de acción que pide confirmación antes de enviar.
// peligro (por defecto) para revocar, reembolsar o borrar; secundario para acciones que devuelven algo (reactivar).
export function Confirmar({ action, texto, pregunta, peligro = true }: { action: () => Promise<void>; texto: string; pregunta: string; peligro?: boolean }) {
  return <BotonConfirmar action={action} texto={texto} pregunta={pregunta} tono={peligro ? "peligro" : "secundario"} />;
}

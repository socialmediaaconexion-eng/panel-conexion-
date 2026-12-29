import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { darDeBaja, idValido } from "@/lib/llamah-clase";
import "../registro.css";

export const metadata: Metadata = { title: "Dejar de recibir correos | LLAMAH", robots: { index: false } };
export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ r?: string; listo?: string }> };

// Se confirma con un botón: los filtros de correo abren los enlaces solos y darían de baja a quien no quiere.
export default async function BajaLlamah({ searchParams }: Props) {
  const { r, listo } = await searchParams;
  async function salir() {
    "use server";
    redirect(`/llamah/baja?listo=${(await darDeBaja(r)) ? "si" : "no"}`);
  }
  return (
    <div className="alma llamah"><main className="ll-clase ll-baja">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/llamah/logo-tallado.svg" alt="LLAMAH by Conexión" className="ll-clase-logo" />
      {listo === "si" ? <><h1>Listo, ya saliste.</h1><p>Borramos tu correo de la lista. Si algún día quieres volver, te registras otra vez.</p></>
        : listo === "no" || !idValido(r) ? <><h1>No pudimos encontrar tu registro.</h1><p>Abre el enlace que está al final del correo. Si sigue sin funcionar, responde ese correo y lo hacemos por ti.</p></>
        : <><h1>¿Quieres dejar de recibir correos de LLAMAH?</h1><p>Borramos tu correo de la lista.</p><form action={salir}><button type="submit" className="btn btn-big">Sí, sacarme de la lista</button></form></>}
    </main></div>
  );
}

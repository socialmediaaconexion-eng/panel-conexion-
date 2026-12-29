import { NextResponse } from "next/server";
import { darDeBaja } from "@/lib/llamah-clase";

// Baja de un clic (RFC 8058): el botón «Anular suscripción» de Gmail o Yahoo manda este POST. Abrir el enlace no borra nada.
export async function POST(req: Request) {
  await darDeBaja(new URL(req.url).searchParams.get("r"));
  return new NextResponse(null, { status: 200 });
}
export function GET(req: Request) {
  const u = new URL(req.url);
  return NextResponse.redirect(new URL(`/llamah/baja?r=${encodeURIComponent(u.searchParams.get("r") ?? "")}`, u));
}

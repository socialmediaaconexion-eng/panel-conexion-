import { NextResponse } from "next/server";

// Manifiesto de la app del alumno: se instala con el ícono de LLAMAH y abre directo en /curso.
export function GET() {
  return NextResponse.json(
    {
      id: "/curso",
      name: "LLAMAH — Mis cursos",
      short_name: "LLAMAH",
      description: "LLAMAH by Conexión: tu curso en el celular",
      start_url: "/curso",
      scope: "/curso",
      display: "standalone",
      background_color: "#140B0A",
      theme_color: "#140B0A", // la noche del volcán, igual que la barra superior y el viewport del área
      icons: [
        { src: "/llamah/icon-192.png", sizes: "192x192", type: "image/png" },
        { src: "/llamah/icon-512.png", sizes: "512x512", type: "image/png" },
        { src: "/llamah/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
      ],
    },
    { headers: { "Content-Type": "application/manifest+json", "Cache-Control": "public, max-age=3600" } },
  );
}

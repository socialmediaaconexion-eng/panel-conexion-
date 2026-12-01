import type { Cliente } from "@/components/landing/clientes";

// Autoridad de Fernanda (Conexión): se usa en /vsl y en /consejo-real para que la prueba social sea la misma.
// Personas y marcas con las que ha trabajado Fernanda (dato dado por ella, 19-nov-2026).
// Fotos de clientes (public/trayectoria/). Solo fotos reales enviadas por Fernanda, con permiso.
export const CLIENTES: Cliente[] = [
  { nombre: "Juan Ads", foto: "/trayectoria/juan-ads.jpg" },
  { nombre: "María Elena Badillo", foto: "/trayectoria/maria-elena-badillo.jpg" },
  { nombre: "Jorge Serratos", foto: "/trayectoria/jorge-serratos.jpg" },
  { nombre: "Marco Lezama", foto: "/trayectoria/marco-lezama.jpg" },
  { nombre: "Manuel de León", foto: "/trayectoria/manuel-de-leon.jpg" },
  { nombre: "Dra. Diana y Dr. Camilo", foto: "/trayectoria/dra-diana-dr-camilo.jpg" },
  { nombre: "Elizabet García Duque", foto: "/trayectoria/elizabet-garcia-duque.jpg" },
];

export const TRAYECTORIA = [
  "Juan Ads", "María Elena Badillo", "Marco Lezama", "Jorge Serratos", "Manuel de León",
  "Dra. Diana y Dr. Camilo", "Elizabet García Duque", "Adriana Vargas", "Empresas en España", "Marcas en todo el mundo",
];

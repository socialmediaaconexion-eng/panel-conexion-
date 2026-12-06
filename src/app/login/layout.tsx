import type { Metadata } from "next";

// El login del panel es una página cliente: el noindex va en este layout.
export const metadata: Metadata = { title: "Entrar al panel — Conexión", robots: { index: false, follow: false } };

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}

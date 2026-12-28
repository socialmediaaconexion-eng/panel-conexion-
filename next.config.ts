import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // ALMA se cerró el 28-dic-2026 (Fer): sus rutas públicas llevan a «Muy pronto: LLAMAH». Next conserva la query (UTMs).
  // /workshop/gracias sigue viva para quien tenga un pago en curso.
  async redirects() {
    return [
      ...["/alma", "/workshop", "/workshop/comprar", "/clase-alma", "/curso/demo", "/curso/demo/:n"]
        .map((source) => ({ source, destination: "/llamah", permanent: false })),
      // La consultoría se llamó «Brújula» en su primer borrador (1-dic-2026).
      { source: "/brujula", destination: "/consejo-real", permanent: false },
      { source: "/brujula/:ruta*", destination: "/consejo-real/:ruta*", permanent: false },
    ];
  },
};

export default nextConfig;

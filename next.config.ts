import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // ALMA (el workshop) también se comparte como conexionteam.app/alma. Next conserva la query (UTMs) al redirigir.
  async redirects() {
    return [
      { source: "/alma", destination: "/workshop", permanent: false },
      // La consultoría se llamó «Brújula» en su primer borrador (1-dic-2026).
      { source: "/brujula", destination: "/consejo-real", permanent: false },
      { source: "/brujula/:ruta*", destination: "/consejo-real/:ruta*", permanent: false },
    ];
  },
};

export default nextConfig;

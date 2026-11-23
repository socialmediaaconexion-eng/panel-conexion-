import { Bricolage_Grotesque, Figtree } from "next/font/google";

// Tipografía de la marca HOY SÍ (distinta de ALMA y de Conexión):
// Bricolage Grotesque para titulares (cálida, con carácter y energía de mañana) y Figtree para el texto (cercana y legible).
export const bricolage = Bricolage_Grotesque({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-hs-display", display: "swap" });
export const figtree = Figtree({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-hs-text", display: "swap" });
export const fuentesHoySi = `${bricolage.variable} ${figtree.variable}`;

// Plan de 30 contenidos de Conexión (motion graphics con valor y chispa).
// Fuente: Estudio de video Conexion\2 - Briefs\30 contenidos Conexion - motion.md (11-dic-2026).

export type EstadoContenido = "hecho" | "semana1" | "idea";

export type Contenido = {
  n: number;
  pilar: string;
  gancho: string;
  chispa: string;
  valor: string;
  tomas: string;
  estado: EstadoContenido;
  video?: string;
};

export const PILARES = [
  { slug: "sistema", nombre: "El sistema" },
  { slug: "pauta", nombre: "Pauta con cabeza" },
  { slug: "contenido", nombre: "Contenido que se cree" },
  { slug: "ia", nombre: "IA con alma" },
  { slug: "historia", nombre: "Detrás de cámara" },
] as const;

export const ESTADOS: Record<EstadoContenido, { label: string; clase: string }> = {
  hecho: { label: "Hecho", clase: "good" },
  semana1: { label: "Semana 1", clase: "red" },
  idea: { label: "Idea", clase: "" },
};

const c = (n: number, pilar: string, gancho: string, chispa: string, valor: string, tomas: string, estado: EstadoContenido = "idea", video?: string): Contenido =>
  ({ n, pilar, gancho, chispa, valor, tomas, estado, video });

export const CONTENIDOS: Contenido[] = [
  c(1, "sistema", "El error #1 al vender online: empezar por los anuncios", "El bloque ANUNCIOS se fuga en monedas y se cae", "El orden: estrategia → guion → video → landing → campañas → panel", "Solo motion", "hecho", "/contenidos/el-orden-que-vende.mp4"),
  c(2, "sistema", "Tu negocio tiene fugas. Te enseño dónde.", "Un tubo con 4 agujeros pierde leads; cada fuga se tapa con un parche rojo", "Anuncio que no detiene, landing lenta, WhatsApp sin respuesta, cero seguimiento", "Panel en laptop", "semana1"),
  c(3, "sistema", "1 + 1 = 3. Así funciona un equipo de verdad.", "Dos esferas chocan y nacen tres", "Sinergia: marketing + ventas + producto medidos juntos", "Oficina 1+1=3 y camiseta (Sinergéticos)"),
  c(4, "sistema", "¿Por qué tu landing no vende? Le falta esto.", "Una landing 3D con piezas que caen en su sitio", "Promesa, prueba, oferta, preguntas, botón", "Pantalla de landing de Conexión"),
  c(5, "sistema", "Lo que pasa cuando alguien deja su WhatsApp y nadie responde", "Un reloj corre y el lead se enfría de rojo a gris", "Velocidad de respuesta = ventas; automatizar el primer mensaje", "Teléfono vibrando (stock)"),
  c(6, "sistema", "Tu panel debería caberte en el celular", "El tablero se encoge del monitor al celular con un clic", "Los 5 números para mirar cada mañana", "Panel real de Conexión"),
  c(7, "pauta", "Más presupuesto no arregla un mal anuncio", "Un embudo al que le echan billetes y se desborda", "Primero el creativo, luego la escala", "Pizarra de métricas", "semana1"),
  c(8, "pauta", "Los 3 segundos que deciden tu anuncio", "Cronómetro gigante de 3 s; el pulgar del scroll se frena", "Hook rate: qué es y cómo subirlo", "Set de producción", "semana1"),
  c(9, "pauta", "Meta ya no quiere que segmentes tanto", "Diez cajitas de intereses se funden en una esfera", "Público amplio + creativos variados", "Stock de redes"),
  c(10, "pauta", "10 anuncios distintos > 1 anuncio perfecto", "Ruleta de 10 creativos; Meta elige el ganador", "Diversidad creativa", "Collage de piezas de Conexión"),
  c(11, "pauta", "Tu píxel tiene los ojos vendados", "Un píxel-ojo se quita la venda", "Píxel + CAPI y los eventos que importan", "Administrador de eventos, sin datos"),
  c(12, "pauta", "Lo que aprendí en lanzamientos de más de USD 100.000", "Una barra que sube número por número, con lupa", "3 lecciones reales de lanzamientos", "Lanzamiento Kajabi, evento sillas"),
  c(13, "contenido", "Del bruto al reel (serie)", "Pantalla partida; el reel se arma capa por capa", "Corte, luz, subtítulos, gráficos, música", "Bruto terraza → VSL conexionteam", "semana1"),
  c(14, "contenido", "Si no capturas la atención en 3 segundos, no existes", "La palabra EXISTES se borra letra por letra", "5 tipos de gancho", "Set de producción en Medellín"),
  c(15, "contenido", "No grabes más. Graba mejor.", "30 videos apilados se vuelven 1 que brilla", "Un buen guion vale por 10 tomas", "Fer en set"),
  c(16, "contenido", "Cómo grabar con el celular para que se vea pro", "Un celular 3D gira y muestra luz, encuadre y audio", "3 ajustes rápidos", "Fer grabando"),
  c(17, "contenido", "Subtítulos: el 80 % ve sin sonido", "Altavoz tachado y palabras en karaoke", "Por qué y cómo subtitular", "Reel de cliente (con permiso)"),
  c(18, "contenido", "El guion que uso para todos mis videos", "Una plantilla que se rellena sola en 5 partes", "Gancho, problema, giro, prueba, CTA", "Pantalla con el guion"),
  c(19, "ia", "Tengo un equipo de 13 que nunca duerme", "13 escritorios se encienden en una oficina 3D", "Cómo trabajo con agentes de IA", "Coding de noche", "semana1"),
  c(20, "ia", "La IA no reemplaza tu criterio. Lo multiplica.", "Un cerebro conecta cables con un chip", "Humano decide, IA ejecuta", "Llamada Conexión"),
  c(21, "ia", "Lo que armé a medianoche con Claude", "Una luna se vuelve un panel encendido", "Construir sistemas sin ser programadora", "Panel en laptop, coding de noche"),
  c(22, "ia", "El contenido que huele a IA se castiga", "Una nariz con lupa olfatea un post genérico", "Usar IA sin perder tu voz", "Stock de redes"),
  c(23, "ia", "Tu arquetipo de marca en 30 segundos", "Ruleta de 12 arquetipos que se detiene", "Para qué sirve el arquetipo (lleva a ALMA)", "Fer en la terraza"),
  c(24, "ia", "3 tareas que ya no hago yo", "Tres tareas tachadas vuelan a un robot", "Reportes, revisión de páginas, primeros mensajes", "Pantallas reales, sin datos"),
  c(25, "historia", "No vendo lo que leí. Vendo lo que construí.", "Un libro se cierra y se vuelve ladrillo de la torre", "Manifiesto de Conexión", "Set, oficina, evento, panel", "semana1"),
  c(26, "historia", "Trabajé años detrás de cámara haciendo brillar a otros", "Un reflector gira y por fin la apunta a ella", "Mostrarse por escalones", "Set de producción, siluetas"),
  c(27, "historia", "El día que todo frenó", "Blanco y negro; el corazón rojo vuelve a latir", "La caída → construir de noche", "Ambulancia, radiografía recortada"),
  c(28, "historia", "Lo que aprendí en un ecosistema donde todo se mide", "Una regla mide todo lo que pasa en pantalla", "Cultura de números (Sinergéticos)", "Oficina, calendario, evento"),
  c(29, "historia", "No se trata de tener la razón. Se trata de conectar.", "Dos flechas chocan y forman la C del logo", "El valor de fondo de Conexión", "Terraza al atardecer, vuelo"),
  c(30, "historia", "Si lo puedes imaginar, lo podemos crear", "Un boceto a lápiz se vuelve una landing 3D", "Cierre de serie + CTA al servicio", "Montaje de todo"),
];

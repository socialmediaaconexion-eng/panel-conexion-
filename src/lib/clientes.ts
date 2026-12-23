// Tareas por cliente: en qué vamos, dónde quedamos, quién lo hace y qué falta que Fer apruebe.
// Lo actualiza Nico (Claude) al cerrar cada bloque de trabajo. Cambia ACTUALIZADO cada vez.
// Aquí no van contraseñas, datos de pacientes ni nombres de compradores.

export const ACTUALIZADO = "16 de diciembre de 2026";

export type EstadoTarea = "aprobar" | "pendiente" | "haciendo" | "esperando" | "hecho";
export type Semaforo = "bien" | "ojo" | "frenado";

export type Tarea = {
  que: string;
  /** Fer, el nombre del cliente o el agente responsable. */
  quien: string;
  estado: EstadoTarea;
  fecha?: string;
  /** Va en la lista «Lo primero» de Fer. */
  urgente?: boolean;
};

export type Cliente = {
  slug: string;
  nombre: string;
  servicio: string;
  semaforo: Semaforo;
  vamos: string;
  quedamos: string;
  /** Lo trabajado y revisado, en orden de fecha. */
  proceso: { fecha: string; que: string }[];
  tareas: Tarea[];
  enlaces?: { nombre: string; url: string }[];
};

export const ESTADOS_TAREA: Record<EstadoTarea, { label: string; clase: string }> = {
  aprobar: { label: "Por aprobar", clase: "red" },
  pendiente: { label: "Pendiente", clase: "warn" },
  haciendo: { label: "En proceso", clase: "" },
  esperando: { label: "Esperando", clase: "" },
  hecho: { label: "Hecho", clase: "good" },
};

export const SEMAFOROS: Record<Semaforo, { label: string; clase: string }> = {
  bien: { label: "En marcha", clase: "good" },
  ojo: { label: "Necesita algo", clase: "warn" },
  frenado: { label: "Frenado", clase: "red" },
};

export const CLIENTES: Cliente[] = [
  {
    slug: "adriana",
    nombre: "Adriana Vargas",
    servicio: "Workshop «Descubre el PLACER» y pauta",
    semaforo: "frenado",
    vamos: "El workshop grabado está a la venta. La pauta está frenada porque Meta no ha podido cobrar.",
    quedamos: "Inversión total: COP 343.522. La campaña de venta gastó COP 68.814 sin compras, así que hay que revisarla antes de volver a invertir.",
    proceso: [
      { fecha: "18-nov", que: "Taller en vivo" },
      { fecha: "22-nov", que: "Workshop grabado a la venta: 10 lecciones, login y pago" },
      { fecha: "25-nov", que: "Respuesta automática en Instagram: de comentario a mensaje directo" },
      { fecha: "25-nov", que: "Pauta encendida, con públicos y medición de ventas" },
      { fecha: "26-nov", que: "Video de venta nuevo en la página" },
      { fecha: "13-dic", que: "Revisión de la cuenta publicitaria: inversión total, campañas y cobros rechazados" },
    ],
    tareas: [
      { que: "Escribirles por WhatsApp a las 2 personas con pago rechazado el 10-dic (confirmar si ya se hizo)", quien: "Fer", estado: "pendiente" },
      { que: "Pagar el saldo de COP 34.072 en Meta y revisar la tarjeta que sale rechazada", quien: "Fer", estado: "pendiente", urgente: true },
      { que: "Revisar por qué la campaña de venta no generó compras y proponer la siguiente", quien: "estratega-campanas", estado: "pendiente" },
      { que: "Aprobar la campaña nueva y su presupuesto antes de encenderla", quien: "Fer", estado: "pendiente" },
      { que: "Confirmar 3 palabras de los subtítulos del video de venta: minutos 0:48, 0:54 y 1:54", quien: "Adriana", estado: "esperando" },
      { que: "Workshop en vivo con 10 lecciones, login y pago", quien: "constructor-embudos", estado: "hecho" },
    ],
    enlaces: [{ nombre: "Página del workshop", url: "https://panel-terapeutas.vercel.app/curso/placer" }],
  },
  {
    slug: "elizabet",
    nombre: "Elizabet García Duque",
    servicio: "Contenido y workshop grabado «Volver a ti»",
    semaforo: "ojo",
    vamos: "El área de estudiantes ya funciona en el PC, con su login, su marca y 14 lecciones. Todavía no está en internet.",
    quedamos: "Cortes de las 14 lecciones definidos. Falta terminar de revisar que no salga nadie que asistió y exportar los videos.",
    proceso: [
      { fecha: "20-nov", que: "Estrategia de contenido y diagnóstico de pauta" },
      { fecha: "23-nov", que: "Página web renovada y 52 fotos editadas" },
      { fecha: "23-nov", que: "Pauta de seguidores dirigida solo a mujeres de 25 a 54 años" },
      { fecha: "25-nov", que: "Respuesta automática en Instagram conectada" },
      { fecha: "26-nov", que: "Preventa del taller «Volver a ti» abierta" },
      { fecha: "11-dic", que: "Eli aprobó el estilo nuevo de carruseles: crema, curvas, rosa empolvado y más fotos suyas" },
      { fecha: "12-dic", que: "Taller en vivo" },
      { fecha: "13-dic", que: "Página de aprobación de reels en borrador" },
      { fecha: "14-dic", que: "Área de estudiantes terminada y probada en el PC" },
    ],
    tareas: [
      { que: "Escribirles por WhatsApp a las 2 personas que intentaron pagar el 11-dic (confirmar si ya se hizo)", quien: "Fer", estado: "pendiente" },
      { que: "Decidir si el workshop grabado es solo para quienes asistieron o también se vende, y en ese caso el precio y los meses de acceso", quien: "Fer", estado: "aprobar", urgente: true },
      { que: "Pasar el workbook final de 31 páginas", quien: "Fer", estado: "pendiente", urgente: true },
      { que: "Conectar la extensión de Claude en Chrome para revisar el Instagram de Eli", quien: "Fer", estado: "pendiente" },
      { que: "Comparar los 8 reels con todo su Instagram y sacar los que ya se publicaron", quien: "community-manager", estado: "esperando" },
      { que: "Reel de muestra con la grabación del taller, para aprobar la calidad nueva", quien: "editor-video", estado: "pendiente" },
      { que: "Terminar la revisión de rostros y exportar las 14 lecciones", quien: "editor-video", estado: "haciendo" },
      { que: "Publicar el área de estudiantes cuando estén los videos (necesita el sí de Fer)", quien: "constructor-embudos", estado: "pendiente" },
      { que: "Responder la lista de material: 4 videos nuevos, frases de primeras sesiones y horarios de fin de año", quien: "Elizabet", estado: "esperando" },
      { que: "Login, 14 lecciones con ejercicios y pruebas completas", quien: "constructor-embudos", estado: "hecho", fecha: "14-dic" },
    ],
    enlaces: [{ nombre: "Página de aprobación de Eli (todavía no enviarla)", url: "https://claude.ai/artifact/WHX3BYKs7Q5Mjp188CUQ2Y" }],
  },
  {
    slug: "alex",
    nombre: "Alex Cuna · HOY SÍ",
    servicio: "Workshop de ventas",
    semaforo: "ojo",
    vamos: "La página está publicada en modo lista de espera, con la venta cerrada.",
    quedamos: "Antes de vender faltan el acuerdo entre ustedes y la fecha.",
    proceso: [
      { fecha: "21-nov", que: "Acceso al panel y agenda de citas de lunes a viernes" },
      { fecha: "23-nov", que: "Página HOY SÍ publicada en lista de espera" },
    ],
    tareas: [
      { que: "Firmar el acuerdo entre Fer y Alex: reparto de ingresos y dueño de la marca", quien: "Fer", estado: "pendiente" },
      { que: "Confirmar que su contrato actual le permite enseñar ventas por su cuenta", quien: "Alex", estado: "esperando" },
      { que: "Definir la fecha de la edición en vivo", quien: "Fer", estado: "pendiente" },
    ],
    enlaces: [{ nombre: "Página", url: "https://conexionteam.app/hoy-si" }],
  },
  {
    slug: "abraham",
    nombre: "Abraham Iglesias",
    servicio: "Implementación USD 1.800 · pagó el 50 % (USD 900)",
    semaforo: "bien",
    vamos: "Pagó el anticipo del 50 % el 16-dic. Página de marca y landing del libro listas para que las revise. Es autor del libro «Todos necesitamos un milagro».",
    quedamos: "Falta enviarle la bienvenida y las 2 páginas. Saldo de USD 900 pendiente (fecha por confirmar).",
    proceso: [
      { fecha: "2-dic", que: "Propuesta de 14 láminas: plan de 30 días, pauta, inversión y lo que necesitamos para arrancar" },
      { fecha: "14-dic", que: "Reunión de arranque, página de marca y landing del libro en boceto" },
      { fecha: "16-dic", que: "Pagó el 50 % (USD 900)" },
    ],
    tareas: [
      { que: "Enviarle la bienvenida y compartir la página de marca y la del libro", quien: "Fer", estado: "pendiente", urgente: true },
      { que: "Acordar la fecha del saldo (USD 900)", quien: "Fer", estado: "pendiente" },
      { que: "Enviar su audio de 30 minutos, los accesos de Meta, fotos y datos del libro", quien: "Abraham", estado: "esperando" },
      { que: "Estrategia y guion de su video (semana 1, cuando arranque)", quien: "guionista-grabacion", estado: "esperando" },
      { que: "Presentación de la propuesta", quien: "estratega-producto", estado: "hecho", fecha: "2-dic" },
    ],
    enlaces: [{ nombre: "Propuesta", url: "https://claude.ai/artifact/FAzh4m3k6DGQHfJrG1Jp54" }],
  },
  {
    slug: "fredy",
    nombre: "Fredy",
    servicio: "Propuesta especial de implementación",
    semaforo: "ojo",
    vamos: "Fer le envió la propuesta. Después del primer trato, Fredy pidió bajar el valor.",
    quedamos: "Última oferta de Fer: COP 3.000.000 en un solo pago, o COP 2.000.000 al inicio y COP 1.500.000 al finalizar. Falta su respuesta.",
    proceso: [
      { fecha: "24-nov", que: "Reunión agendada" },
      { fecha: "26-nov", que: "Propuesta especial en PDF, con una jornada de grabación presencial" },
    ],
    tareas: [
      { que: "Elegir la forma de pago y confirmar por escrito", quien: "Fredy", estado: "esperando" },
      { que: "Dejar por escrito qué incluye el valor nuevo: si sigue la jornada de grabación y quién paga el viaje", quien: "Fer", estado: "pendiente" },
      { que: "Propuesta en PDF", quien: "estratega-producto", estado: "hecho", fecha: "26-nov" },
    ],
  },
  {
    slug: "francisco",
    nombre: "Francisco Páez · El Estratega Laboral",
    servicio: "Consejo Real: 2 sesiones",
    semaforo: "ojo",
    vamos: "La presentación de la sesión 1, la estrategia, el plan de 90 días y la landing están listos en borrador.",
    quedamos: "Sesión 1 hoy 14-dic a las 2:00 p. m. Falta la fecha de la sesión 2.",
    proceso: [
      { fecha: "11-dic", que: "Clase «Antes de pautar»" },
      { fecha: "12-dic", que: "Diagnóstico de su ecosistema digital" },
      { fecha: "13-dic", que: "Compró Consejo Real" },
      { fecha: "13-dic", que: "Revisión de su pauta: 131 conversaciones entre septiembre y diciembre" },
      { fecha: "13-dic", que: "Investigación de referentes, estrategia, plan de 90 días y landing en borrador" },
    ],
    tareas: [
      { que: "Aprobar la «Estrategia en simple» y la landing propuesta", quien: "Fer", estado: "aprobar" },
      { que: "Reemplazar el diagnóstico que ya es público por la versión 2: el actual tiene un dato equivocado sobre su pauta", quien: "Fer", estado: "aprobar" },
      { que: "Hacer la sesión 1 y salir con la fecha de la sesión 2", quien: "Fer", estado: "pendiente", fecha: "hoy, 2:00 p. m.", urgente: true },
      { que: "Descargar sus 11 contactos del formulario de Meta", quien: "Francisco", estado: "esperando", fecha: "antes del 31-dic" },
      { que: "Enviar capturas de su LinkedIn y contar si sigue con Suricatum", quien: "Francisco", estado: "esperando" },
      { que: "Ajustar presentación y plan con lo que Fer apruebe", quien: "estratega-digital", estado: "esperando" },
      { que: "Diagnóstico, estrategia, plan y landing en borrador", quien: "estratega-digital", estado: "hecho", fecha: "13-dic" },
    ],
    enlaces: [
      { nombre: "Estrategia en simple", url: "https://claude.ai/artifact/WNdcfVZ4nyaxoFxqxUCX1p" },
      { nombre: "Landing propuesta", url: "https://claude.ai/artifact/Qo5F71kobZmobiVJCvoUnG" },
      { nombre: "Presentación sesión 1", url: "https://claude.ai/artifact/PUL43dNVhT6DYmuUv9jemJ" },
      { nombre: "Plan de 90 días", url: "https://claude.ai/artifact/J3ew5XyUDrbgFd1CeQQU7d" },
      { nombre: "Diagnóstico, versión 2", url: "https://claude.ai/artifact/UrJSEfyNGQUug7Sdi6FTjC" },
    ],
  },
  {
    slug: "conexion",
    nombre: "Conexión",
    servicio: "Contenido de tu marca",
    semaforo: "bien",
    vamos: "Los 7 carruseles están programados en Instagram y Facebook hasta el domingo 20. Los reels aprobados también.",
    quedamos: "Las 7 frases de la semana esperan tu sí. La de hoy a las 8:00 a. m. no salió.",
    proceso: [
      { fecha: "20-nov", que: "Landing, lema y valores" },
      { fecha: "21-nov", que: "Manual de marca y foto de perfil oficial" },
      { fecha: "11-dic", que: "Estilo de los reels aprobado y plan de 30 contenidos" },
      { fecha: "13-dic", que: "Carruseles rediseñados, aprobados y programados" },
    ],
    tareas: [
      { que: "Aprobar las 7 frases de la semana", quien: "Fer", estado: "aprobar", urgente: true },
      { que: "Decidir si se borra de Facebook la frase «La IA no tiene tu historia. Tú sí.»", quien: "Fer", estado: "aprobar" },
      { que: "Subir el reel Autoridad a YouTube (6:00 p. m.) y TikTok (8:15 p. m.)", quien: "Fer", estado: "pendiente", fecha: "hoy 14-dic", urgente: true },
      { que: "Subir el reel Embudos de la prehistoria a YouTube (6:00 p. m.) y TikTok (8:15 p. m.)", quien: "Fer", estado: "pendiente", fecha: "16-dic" },
      { que: "Grabar 20 a 30 minutos respondiendo las preguntas de la semana", quien: "Fer", estado: "pendiente" },
      { que: "Dar permiso en GitHub a ferconecta111-png, para publicar los cambios del panel", quien: "Fer", estado: "pendiente", urgente: true },
      { que: "Preparar el contenido del 21 al 27 de diciembre", quien: "productor-contenidos", estado: "pendiente" },
      { que: "Carruseles con el diseño nuevo, programados", quien: "community-manager", estado: "hecho", fecha: "13-dic" },
    ],
  },
  {
    slug: "alma",
    nombre: "ALMA",
    servicio: "Workshop de IA de Conexión",
    semaforo: "frenado",
    vamos: "La landing está publicada. Los precios por fecha están programados en el código, pero sin publicar.",
    quedamos: "Sin el permiso de GitHub no puedo subir los precios nuevos, y sin la cuenta de Resend nadie recibe su acceso automático.",
    proceso: [
      { fecha: "21-nov", que: "Landing, pago y área de estudiantes publicados" },
      { fecha: "11-dic", que: "Precios por fecha programados en el código" },
    ],
    tareas: [
      { que: "Decidir los 11 cupos y el Círculo Fundador", quien: "Fer", estado: "aprobar" },
      { que: "Grabar la bienvenida y el módulo 1", quien: "Fer", estado: "pendiente" },
      { que: "Crear la cuenta de Resend con el correo de Conexión", quien: "Fer", estado: "pendiente" },
      { que: "Publicar los precios por fecha y hacer una compra de prueba", quien: "constructor-embudos", estado: "esperando" },
    ],
    enlaces: [{ nombre: "Landing", url: "https://conexionteam.app/clase-alma" }],
  },
];

const ORDEN: EstadoTarea[] = ["aprobar", "pendiente", "haciendo", "esperando", "hecho"];
export const ordenar = (t: Tarea[]) => [...t].sort((a, b) => ORDEN.indexOf(a.estado) - ORDEN.indexOf(b.estado));

export type TareaConCliente = Tarea & { cliente: string };
const todas: TareaConCliente[] = CLIENTES.flatMap((c) => c.tareas.map((t) => ({ ...t, cliente: c.nombre.split(" · ")[0] })));
/** Numeradas en la página, para que Fer conteste «apruebo 1 y 3». */
export const PARA_APROBAR = todas.filter((t) => t.estado === "aprobar");
export const LO_PRIMERO = todas.filter((t) => t.urgente && t.quien === "Fer" && t.estado === "pendiente");
export const DEL_EQUIPO = todas.filter((t) => /-/.test(t.quien) && t.estado !== "hecho");

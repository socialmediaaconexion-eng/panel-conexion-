-- HOY SÍ — Taller de cierre de ventas con IA y corazón (Alex Cuna · by Conexión). Segundo curso del workshop.
-- Reutiliza el modelo de 0009 (cursos, módulos, lecciones, alumnos, inscripciones) y el mismo flujo de ALMA:
-- landing /hoy-si → /hoy-si/comprar → link de Bold → /hoy-si/gracias → activación (cron o gracias) → /curso/hoy-si.
-- NO se corre automáticamente: la sesión principal la ejecuta. Es idempotente (se puede correr dos veces).

-- ───────────────────────── Eventos del embudo ─────────────────────────
-- Pasos de cada embudo de curso: vista, video_play, cta, comprar (abrió el formulario), checkout (link de Bold),
-- pago, gracias, acceso (primer ingreso) y espera (lista de espera). ALMA usa workshop_*, HOY SÍ usa hoysi_*.
alter table embudo_eventos drop constraint if exists embudo_eventos_evento_check;
alter table embudo_eventos add constraint embudo_eventos_evento_check check (evento in (
  'vsl_vista', 'video_play', 'video_25', 'video_50', 'video_75', 'video_100',
  'cta_aplicar', 'aplicar_vista', 'agenda_vista', 'gracias_vista',
  'workshop_vista', 'workshop_video_play', 'workshop_cta', 'workshop_comprar', 'workshop_checkout', 'workshop_pago', 'workshop_gracias', 'workshop_acceso', 'workshop_espera',
  'hoysi_vista', 'hoysi_video_play', 'hoysi_cta', 'hoysi_comprar', 'hoysi_checkout', 'hoysi_pago', 'hoysi_gracias', 'hoysi_acceso', 'hoysi_espera'
));

-- ───────────────────────── Lista de espera ─────────────────────────
-- Interesados mientras la venta de un curso está cerrada (HOYSI.ventaAbierta = false). La escribe el servidor
-- con la clave de servicio (formulario público); solo los gestores la leen en el panel.
create table if not exists lista_espera (
  id uuid primary key default gen_random_uuid(),
  curso_slug text not null check (curso_slug ~ '^[a-z0-9-]+$'),
  nombre text,
  email text check (email is null or email = lower(email)),
  whatsapp text,
  sesion text, utm_source text, utm_medium text, utm_campaign text, utm_content text,
  avisado_at timestamptz,
  created_at timestamptz not null default now(),
  check (email is not null or whatsapp is not null)
);
create index if not exists lista_espera_curso on lista_espera (curso_slug, created_at desc);
create unique index if not exists lista_espera_email on lista_espera (curso_slug, email) where email is not null;

alter table lista_espera enable row level security;
drop policy if exists lista_espera_gestor on lista_espera;
create policy lista_espera_gestor on lista_espera for all to authenticated using (fn_es_gestor()) with check (fn_es_gestor());
grant all on lista_espera to service_role;
grant select, update, delete on lista_espera to authenticated;

-- ───────────────────────── Curso HOY SÍ (siembra) ─────────────────────────
-- Fuente: "Alex - Workshop HOY SI\2 - Diseño del workshop.md" (23-nov-2026). Precio único USD 45 (igual a ALMA, decidido por Fer el 23-nov),
-- pago único, solo USD (precio_cop vacío = todos pagan en dólares con tarjeta). Grabado al mismo precio.
-- Queda INACTIVO: se activa en Panel → Workshops → Contenido cuando Fer y Alex confirmen fecha, precio y contrato
-- (y a la vez HOYSI.ventaAbierta = true en src/lib/hoysi.ts). meses_acceso = 12 como ALMA [CONFIRMAR CON FER].
-- Los prompts son el borrador del diseño del taller: Alex los valida antes de publicarlos.
with c as (
  insert into cursos (slug, titulo, descripcion, precio_usd, precio_cop, meses_acceso, activo)
  values ('hoy-si', 'HOY SÍ',
          'Taller de cierre de ventas con IA y corazón, por Alex Cuna. Tu guion de cierre, tus respuestas a las 5 objeciones de tu negocio y tus mensajes de seguimiento.',
          45, null, 12, false)
  on conflict (slug) do nothing
  returning id
), mods(orden, numerado, titulo, descripcion, entregable) as (
  values
    (0, false, 'Intro: el día es hoy, para decidir, no para presionar', 'Los dos enemigos de la venta, el Método HOY en una tarjeta y tu copiloto de IA con el contexto de tu negocio.', 'Claude configurado con tu negocio (prompt 0).'),
    (1, true, 'Conecta y comprende', 'La llamada se gana antes de dar el precio: los primeros 3 minutos y las 5 preguntas de diagnóstico.', 'Tu ficha prellamada y tus 5 preguntas de diagnóstico.'),
    (2, true, 'Clarifica', 'Presentar el precio con calma y encontrar la preocupación detrás de cada objeción. Role-play con Claude.', 'Tu banco de objeciones con respuestas y un role-play hecho.'),
    (3, true, 'Concreta hoy', 'Invitar a decidir con tres salidas válidas, responder al “lo voy a pensar” y hacer seguimiento con respeto.', 'Tu secuencia de seguimiento y tu checklist de llamada.'),
    (4, false, 'Cierre: tu plan de 7 días', 'El reto: el método en 3 conversaciones reales y tu autoevaluación con el scorecard.', 'Tu reto de 7 días y tu scorecard.')
), lecs(modulo, orden, titulo, descripcion, duracion, prompt) as (
  values
    (0, 1, 'Sesión en vivo: fecha y enlace', 'Fecha, hora y enlace de la sesión en vivo: [POR DEFINIR]. Después aquí queda la grabación.', null, null),
    (0, 2, 'Prompt 0: el contexto de tu negocio', 'Se pega una vez al inicio y se usa en todo el taller.', 5,
     'Eres mi copiloto de ventas. Vendo [producto/servicio] a [tipo de cliente] por [WhatsApp / llamada / en persona]. Precio: [precio]. Lo que resuelve: [resultado]. Lo que lo hace distinto: [diferencial]. Mi estilo: cercano, honesto, sin presión. Trabajamos con el Método HOY: 1) Conecta, 2) Comprende (diagnóstico), 3) Clarifica (une lo que siente la persona con un plan y atiende objeciones), 4) Concreta hoy (sí, no claro o siguiente paso con fecha). Nunca me sugieras urgencia falsa, escasez inventada ni presión. Confirma que entendiste en 3 líneas.'),
    (1, 1, 'Prompt 1: preparar la llamada', 'Ficha de 5 minutos con lo que sabes del interesado (sin datos sensibles, nombre cambiado).', 5,
     'Esta es la información que tengo del interesado: [pega chat o formulario SIN datos sensibles; cambia el nombre]. Hazme una ficha de 5 minutos: 1) qué creo que está viviendo (hipótesis, marcadas como hipótesis), 2) 3 preguntas de apertura para conectar, 3) lo que NO debo asumir, 4) la objeción más probable y cómo explorarla.'),
    (1, 2, 'Prompt 2: tus preguntas de diagnóstico', 'Las 5 preguntas para tu negocio, en versión llamada y WhatsApp.', 5,
     'Dame 5 preguntas de diagnóstico para mi negocio, una por cada tema: el problema, lo que ya intentó, lo que le cuesta seguir igual, lo que quiere lograr y por qué ahora. Que suenen naturales, como en una conversación, no como un interrogatorio. Dame 2 versiones de cada una: para llamada y para WhatsApp.'),
    (2, 1, 'Prompt 3: tu banco de objeciones', 'Las 5 objeciones universales más 3 de tu negocio, con respuestas en tu voz.', 8,
     'Lista las 5 objeciones más probables de mis clientes (incluye precio, tiempo, "lo consulto con mi pareja", desconfianza y "ahora no") y 3 específicas de mi negocio. Para cada una: a) qué preocupación real suele haber detrás, b) una pregunta para explorarla, c) una respuesta corta en mi voz, sin presionar, d) cuándo es mejor aceptar un no.'),
    (2, 2, 'Prompt 4: role-play con un cliente difícil', 'Practica con Claude y recibe retroalimentación paso a paso.', 10,
     'Vamos a hacer un role-play. Tú eres un cliente [describe: p. ej., mamá de 40 años interesada pero con miedo a gastar]. Yo soy el vendedor. Sé realista: pon 2 objeciones y no aceptes fácil. Responde solo como el cliente, un mensaje a la vez. Cuando escriba "FIN", sal del personaje y evalúame del 1 al 5 en cada paso del Método HOY, con 1 cosa que hice bien y 1 que debo mejorar en cada paso.'),
    (3, 1, 'Prompt 5: tu secuencia de seguimiento', 'Mensajes para los días 0, 1, 3 y 7, con salida digna.', 5,
     'El interesado quedó en [situación: "lo voy a pensar" / no respondió / pidió hablar con su pareja]. Escríbeme una secuencia de WhatsApp para los días 0, 1, 3 y 7. Mensajes cortos y humanos, que aporten algo (un recordatorio de lo que me dijo, una pregunta o un recurso), sin culpa ni urgencia falsa. El último mensaje debe darle una salida digna para decir que no.'),
    (3, 2, 'Prompt 6: revisar una conversación', 'Con permiso de la persona, nombres cambiados y sin datos personales.', 5,
     'Te pego una conversación de venta [con permiso de la persona, nombres cambiados y sin datos personales]. Evalúala paso a paso con el Método HOY: dónde conecté, qué no pregunté en el diagnóstico, si di el precio demasiado pronto, cómo manejé la objeción y si cerré con una decisión clara. Dame las 3 frases exactas que yo podría decir distinto la próxima vez.'),
    (4, 1, 'Prompt 7 (bono): resumen para tu registro', 'Cinco líneas después de cada conversación.', 3,
     'Resume esta conversación en 5 líneas para mi registro: situación, lo que quiere, la objeción, lo que acordamos y el siguiente paso con fecha.'),
    (4, 2, 'Tu reto de 7 días', 'Aplica el método en 3 conversaciones reales y califícate del 1 al 5 en cada C con el scorecard.', 3, null)
), m as (
  insert into modulos (curso_id, orden, numerado, titulo, descripcion, entregable)
  select c.id, mods.orden, mods.numerado, mods.titulo, mods.descripcion, mods.entregable from c, mods
  returning id, orden
)
insert into lecciones (modulo_id, orden, titulo, descripcion, duracion_min, prompt)
select m.id, lecs.orden, lecs.titulo, lecs.descripcion, lecs.duracion, lecs.prompt
from m join lecs on lecs.modulo = m.orden;

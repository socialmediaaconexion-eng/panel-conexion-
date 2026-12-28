-- LLAMAH: tres cursos con un solo acceso (Machine Content, Machine Embudo y Machine CRM).
-- Quien compra uno ve uno; quien compra LLAMAH completo tiene los tres. El usuario y la contraseña son los mismos.
-- Solo Machine Content queda activo (Fer, 28-dic-2026). Embudo y CRM quedan inactivos hasta terminarlos.
-- Ya se aplicó en producción por la API el 28-dic-2026; este archivo deja el registro.
-- No borra ni cambia el curso «alma», sus alumnos ni sus pagos. Se puede correr dos veces.
-- Precio en USD: propuesta pendiente de aprobación de Fer. precio_cop queda vacío hasta definirlo.
begin;

insert into cursos (slug, titulo, descripcion, precio_usd, meses_acceso, activo) values ('machine-content', 'Machine Content', 'Ordena, edita, revisa y publica tu contenido con tu propio equipo de asistentes.', 29, 12, true) on conflict (slug) do nothing;
insert into cursos (slug, titulo, descripcion, precio_usd, meses_acceso, activo) values ('machine-embudo', 'Machine Embudo', 'Tu página, tu pago y tus anuncios conectados.', 29, 12, false) on conflict (slug) do nothing;
insert into cursos (slug, titulo, descripcion, precio_usd, meses_acceso, activo) values ('machine-crm', 'Machine CRM', 'Todos tus contactos y tu seguimiento en un solo lugar.', 29, 12, false) on conflict (slug) do nothing;

insert into modulos (curso_id, orden, titulo, entregable)
select c.id, v.orden, v.titulo, v.entregable from (values
  ('machine-content', 1, 'Prepara tu Claude', 'Tu Claude instalado y conectado con Visual Studio Code.'),
  ('machine-content', 3, 'Tu marca', 'Tu arquetipo y tu estilo, escritos en tu ficha de marca.'),
  ('machine-content', 2, 'Tu equipo de asistentes', 'Tu carpeta lista, con cinco asistentes y tus videos en orden.'),
  ('machine-content', 4, 'Edita tu contenido', 'Tu primer video y tu primer carrusel terminados.'),
  ('machine-content', 5, 'Aprueba, programa y publica', 'Tu página para aprobar y tu rutina semanal.'),
  ('machine-embudo', 1, 'Tu página', 'Tu página publicada con enlace propio.'),
  ('machine-embudo', 2, 'Tu negocio en Meta', 'Tu portafolio ordenado y verificado.'),
  ('machine-embudo', 3, 'Tus anuncios', 'Tu primera campaña, montada y en pausa.'),
  ('machine-crm', 1, 'Tu panel', 'Tu panel funcionando en el celular.'),
  ('machine-crm', 2, 'Tu seguimiento', 'Tu rutina diaria de seguimiento.')
) v(slug, orden, titulo, entregable) join cursos c on c.slug = v.slug
where not exists (select 1 from modulos m where m.curso_id = c.id and m.orden = v.orden);

insert into lecciones (modulo_id, orden, titulo, descripcion)
select m.id, v.orden, v.titulo, v.descripcion from (values
  ('machine-content', 1, 1, 'Elige tu plan de Claude', 'Pro o Max: cuál te sirve según cómo trabajas.'),
  ('machine-content', 1, 2, 'Instala Claude y conéctalo con Visual Studio Code', 'Paso a paso, desde cero.'),
  ('machine-content', 3, 1, 'Descubre tu arquetipo', 'Haz el test y úsalo para que tu contenido suene a ti.'),
  ('machine-content', 3, 2, 'Elige tu estilo', 'Haz tu guía de marca en PDF (colores, letras y texturas) y elige entre seis estilos de carruseles y cuatro de subtítulos.'),
  ('machine-content', 2, 1, 'Conoce a tu equipo', 'Descarga tus cinco asistentes: ordenar, editar, animar, revisar y publicar.'),
  ('machine-content', 2, 2, 'Organiza tus videos', 'Tu material en orden y tu semana armada.'),
  ('machine-content', 4, 1, 'Edita tu primer video', 'Cortes, subtítulos y música, pidiéndolo con tus palabras.'),
  ('machine-content', 4, 2, 'Haz tus carruseles y frases', 'De una idea a un carrusel con tu estilo.'),
  ('machine-content', 5, 1, 'Conecta tus redes', 'Tus cuentas listas para publicar.'),
  ('machine-content', 5, 2, 'Aprueba tus contenidos en lote', 'Crea tu página de aprobación y elige cómo publicar.'),
  ('machine-content', 5, 3, 'Tu semana completa', 'Ordenar, editar, revisar, aprobar y publicar, día por día.'),
  ('machine-embudo', 1, 1, 'La página en 7 bloques', 'Qué va en cada parte y por qué.'),
  ('machine-embudo', 1, 2, 'Publica tu página', 'Con tu enlace, tu formulario y tu WhatsApp.'),
  ('machine-embudo', 1, 3, 'Conecta tu pago', 'Cobra en línea desde tu página.'),
  ('machine-embudo', 2, 1, 'Conecta tu negocio en Meta', 'Página, Instagram, cuenta publicitaria y equipo.'),
  ('machine-embudo', 2, 2, 'Verifica tu negocio en Meta', 'La app y los documentos.'),
  ('machine-embudo', 3, 1, 'Los permisos de tu token', 'Dónde se crean, cuáles marcar y cómo revisarlos.'),
  ('machine-embudo', 3, 2, 'Claude y tus anuncios de Meta', 'Tú piensas la estrategia y Claude te ayuda a montarla.'),
  ('machine-crm', 1, 1, 'Qué debe tener tu CRM', 'Etapas, datos y próximos pasos.'),
  ('machine-crm', 1, 2, 'Crea tu CRM con Claude', 'Paso a paso.'),
  ('machine-crm', 1, 3, 'Instálalo en tu celular', 'Ábrelo como una app.'),
  ('machine-crm', 2, 1, 'Conecta tu página con tu CRM', 'Cada registro llega solo.'),
  ('machine-crm', 2, 2, 'Mensajes de seguimiento', 'Qué decir y cuándo.')
) v(slug, modulo, orden, titulo, descripcion) join cursos c on c.slug = v.slug join modulos m on m.curso_id = c.id and m.orden = v.modulo
where not exists (select 1 from lecciones l where l.modulo_id = m.id and l.orden = v.orden);

commit;

-- ALMA: oferta unificada (aprobada por Fer el 1-dic-2026).
-- Deja en la base lo que la landing ya promete (src/lib/workshop.ts → WORKSHOP.temarioOferta):
--   · Módulo 3, A de Agentes: equipo de marketing de 6 agentes (3 en las lecciones y 3 como skills descargables).
--   · Módulo 4, L de Landing: landing de captación con pasarela de pago y la lección nueva «Conecta tu pasarela de pago».
-- Con esto el curso queda en 25 lecciones contando Bienvenida y Cierre (unas 2 h 45).
-- Se aplica a mano en el SQL Editor de Supabase (o desde Panel → Workshop → Contenido). Se puede correr dos veces.

update cursos
set descripcion = 'Dale ALMA a tu negocio con IA. Arma con Claude, sin saber programar, tu equipo de marketing, tu sistema de captación con pago y tu CRM en el celular.'
where slug = 'alma';

update modulos m
set descripcion = 'Tu equipo de marketing de 6 agentes: estratega de marca, guionista y redactor de tu landing en las lecciones, más editor de video, diseñador y project manager como skills descargables.',
    entregable = '6 agentes listos (3 armados en las lecciones y 3 skills descargables) y 1 guion de presentación de 60 segundos.'
from cursos c
where m.curso_id = c.id and c.slug = 'alma' and m.orden = 3;

update modulos m
set descripcion = 'Tu landing de captación publicada con tu link, WhatsApp, formulario y pasarela de pago conectada (Bold, Hotmart o Stripe).',
    entregable = 'Landing publicada con link propio, botón a WhatsApp, formulario y pasarela de pago conectada.'
from cursos c
where m.curso_id = c.id and c.slug = 'alma' and m.orden = 4;

-- Lección nueva al final del módulo 4 (después de «Tu embudo mínimo»), sin video hasta que se grabe.
insert into lecciones (modulo_id, orden, titulo, descripcion, video_url, duracion_min, recursos, vista_previa)
select m.id,
       coalesce((select max(l.orden) from lecciones l where l.modulo_id = m.id), 0) + 1,
       'Conecta tu pasarela de pago',
       'Conectar Bold, Hotmart o Stripe a tu landing para cobrar en línea.',
       null, 10, '[]'::jsonb, false
from modulos m
join cursos c on c.id = m.curso_id
where c.slug = 'alma' and m.orden = 4
  and not exists (
    select 1 from lecciones l where l.modulo_id = m.id and lower(trim(l.titulo)) = lower('Conecta tu pasarela de pago')
  );

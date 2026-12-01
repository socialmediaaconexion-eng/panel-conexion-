-- ALMA: temario con el método del copy final (1-dic-2026): se construye en el computador (Windows o Mac) con
-- Visual Studio Code y Claude Code; las lecciones se ven en el celular. El módulo 6 suma la pestaña «Contactos».
-- Actualiza solo títulos, descripciones y entregables (no crea ni borra lecciones, no toca videos ni progreso).
-- Es la misma información de src/lib/workshop.ts → WORKSHOP.temarioOferta (lo que la landing y la demo muestran mientras
-- esto no se aplique). Va después de la 0012. Se aplica a mano en el SQL Editor de Supabase. Se puede correr dos veces:
-- cada update deja el mismo valor y no inserta filas.

update cursos
set descripcion = 'Dale ALMA a tu negocio con IA. Con Claude, en tu computador y sin programar, armas tu equipo de marketing de 6 asistentes, tu página que cobra y tu CRM en el celular.'
where slug = 'alma';

-- Módulo 2 · Tu Claude listo: VS Code + Claude Code + el diario de tu marca (CLAUDE.md).
update modulos m
set entregable = 'Carpeta «Mi negocio» con tu CLAUDE.md.'
from cursos c
where m.curso_id = c.id and c.slug = 'alma' and m.orden = 2;

-- Módulo 6 · Tu CRM en el celular (nombre del copy final): tus números y tus contactos.
update modulos m
set titulo = 'Tu CRM en el celular',
    descripcion = 'Tus números y tus contactos, a la vista en tu celular.',
    entregable = 'Tu CRM en el celular: tus contactos con su estado y tus 5 números, y tu rutina de 15 minutos los lunes.'
from cursos c
where m.curso_id = c.id and c.slug = 'alma' and m.orden = 6;

-- Lecciones, por (orden del módulo, orden de la lección).
update lecciones l
set titulo = v.titulo, descripcion = v.descripcion
from modulos m
join cursos c on c.id = m.curso_id and c.slug = 'alma'
join (values
  (2, 1, 'Instala tu espacio de trabajo en el computador',
         'Instalar Visual Studio Code, la extensión Claude Code y dejar lista tu cuenta de Claude Pro, pantalla por pantalla, en Windows o Mac.'),
  (2, 2, 'Lo básico: tu carpeta, Claude Code y el diario de tu marca',
         'Entender tus archivos, pedirle bien a Claude con el método de 4 partes (contexto, tarea, formato y ejemplo) y qué es el CLAUDE.md, el diario de tu marca.'),
  (2, 3, 'Tu primer proyecto: Mi negocio',
         'Crear tu carpeta «Mi negocio» con tu CLAUDE.md y tu Ficha ALMA para que Claude ya sepa quién eres.'),
  (4, 2, 'Pídele a Claude Code tu landing',
         'Claude Code crea tu página en tu carpeta con el copy del agente 3.'),
  (4, 3, 'Publícala gratis con tu link',
         'Tener tu landing en internet con tu link.'),
  (6, 2, 'Tu hoja de control, tus contactos y tus links con UTM',
         'Registrar tus números y tus contactos (nombre, WhatsApp, estado, fuente, próxima acción y notas) en un solo lugar, y saber de qué red llega cada persona.'),
  (6, 3, 'Pídele a Claude Code tu panel',
         'Claude Code arma en tu carpeta un panel que lee tu hoja, con tus 5 números y tus contactos con botón de WhatsApp, guardado en la pantalla de inicio del celular.')
) as v(modulo, orden, titulo, descripcion) on v.modulo = m.orden
where l.modulo_id = m.id and l.orden = v.orden;

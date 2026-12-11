-- Automatización propia de Conexión "comentario -> DM" en Instagram (11-dic-2026).
-- Reemplaza a ManyChat: cuando alguien comenta una palabra clave en un reel de Conexión,
-- se le manda un DM con su regla y, si la regla lo pide, una respuesta pública corta.
-- Es infraestructura propia de Conexión: su propia app de Meta, su token y su base. No comparte nada
-- con la de las clientas (panel-terapeutas).
--
-- reglas: lista de reglas, cada una con sus palabras clave y su mensaje. Ejemplo:
--   [{"palabras":["claude"],"mensaje":"…","respuesta_publica":"¡Volando a tu DM! 🔥🏎️"}]
-- Las palabras se comparan sin tildes ni mayúsculas y como palabra completa.
-- Seguro de correr varias veces.

create table if not exists ig_automatizaciones (
  id uuid primary key default gen_random_uuid(),
  cuenta text not null,                 -- nombre legible, p. ej. "Conexión"
  ig_business_id text not null,         -- Instagram Business Account ID (llega en cada webhook)
  page_id text not null,                -- página de Facebook vinculada (el DM sale por /{page_id}/messages)
  access_token text not null,           -- token de la página con instagram_manage_messages/comments: rotar aquí
  reglas jsonb not null default '[]'::jsonb,
  activo boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create unique index if not exists ig_automatizaciones_business_idx on ig_automatizaciones(ig_business_id);

-- Idempotencia: Meta reintenta eventos. Sin esto, un reintento manda el mismo DM dos veces.
create table if not exists ig_eventos_procesados (
  comment_id text primary key,
  ig_business_id text,
  regla text,
  resultado text,
  created_at timestamptz not null default now()
);

-- Solo el servidor (service role) lee y escribe: ningún usuario del panel ve el token.
alter table ig_automatizaciones enable row level security;
alter table ig_eventos_procesados enable row level security;

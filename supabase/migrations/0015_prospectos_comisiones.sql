-- 22-dic-2026 · Prospectos para seguimiento y comisiones del equipo.
-- Seguro de correr varias veces.

-- PROSPECTOS: empresas a las que se escribe a mano (lista investigada, no leads del embudo).
-- Todo el equipo activo (closers incluidos) los ve y actualiza el seguimiento; solo el servidor crea o borra.
create table if not exists prospectos (
  id uuid primary key default gen_random_uuid(),
  lista text not null default 'empresas-ia',       -- de qué investigación salió (p. ej. empresas-ia-22dic)
  pais text,
  ciudad text,
  empresa text not null,
  sector text,
  anios_operando text,
  tamano_aprox text,
  decisor text,
  web text,
  instagram_url text,
  linkedin_url text,
  correo text,
  whatsapp text,
  telefono text,
  senal_busca_ia text,
  senal_necesita text,
  senal_puede_pagar text,
  por_que_no_sola text,
  puntaje_pago smallint,
  puntaje_necesidad smallint,
  mensaje_sugerido text,
  fuente_url text,
  verificado boolean not null default false,
  estado text not null default 'nuevo'
    check (estado in ('nuevo', 'contactado', 'respondio', 'llamada', 'propuesta', 'ganado', 'descartado')),
  asignado_a uuid references sellers(id) on delete set null,
  ultimo_contacto timestamptz,
  proximo_paso text,
  notas text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (lista, empresa)
);
create index if not exists prospectos_estado_idx on prospectos(estado);

alter table prospectos enable row level security;
drop policy if exists prospectos_select on prospectos;
create policy prospectos_select on prospectos for select to authenticated using ((fn_seller_actual()).id is not null);
grant all on prospectos to service_role;
grant select on prospectos to authenticated;

-- COMISIONES: lo que se le debe a cada closer por un cliente, y los pagos que se le han hecho.
-- Solo admin / manager / asignador las ven (los closers no ven ventas ni comisiones).
create table if not exists comisiones (
  id uuid primary key default gen_random_uuid(),
  seller_id uuid not null references sellers(id) on delete restrict,
  cliente text not null,
  concepto text not null,
  cobro_id uuid references cobros(id) on delete set null,
  moneda text not null default 'MXN',
  monto_total numeric(12, 2) not null check (monto_total > 0),
  notas text,
  created_at timestamptz not null default now()
);

create table if not exists comision_pagos (
  id uuid primary key default gen_random_uuid(),
  comision_id uuid not null references comisiones(id) on delete cascade,
  monto numeric(12, 2) not null check (monto > 0),
  fecha date not null default current_date,
  nota text,
  created_at timestamptz not null default now()
);

alter table comisiones enable row level security;
alter table comision_pagos enable row level security;
drop policy if exists comisiones_select on comisiones;
create policy comisiones_select on comisiones for select to authenticated using (fn_es_gestor());
drop policy if exists comision_pagos_select on comision_pagos;
create policy comision_pagos_select on comision_pagos for select to authenticated using (fn_es_gestor());
grant all on comisiones, comision_pagos to service_role;
grant select on comisiones, comision_pagos to authenticated;

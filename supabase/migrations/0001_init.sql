-- Esquema inicial de MecanIA (multi-taller)
-- Ejecutar en el SQL Editor del proyecto Supabase del PoC.

create type tipo_taller as enum ('mecanica', 'recambios');
create type direccion_llamada as enum ('entrante', 'saliente');
create type estado_llamada as enum ('programada', 'en_curso', 'completada', 'fallida', 'no_contesta');

create table talleres (
  id uuid primary key default gen_random_uuid(),
  nombre text not null,
  tipo tipo_taller not null default 'mecanica',
  telefono text,
  -- umbral "fuera de horario" configurable por taller:
  hora_corte time not null default '15:00',
  horario_apertura time not null default '09:00',
  horario_cierre time not null default '19:00',
  zona_horaria text not null default 'Europe/Madrid',
  created_at timestamptz default now()
);

create table usuarios_taller (
  user_id uuid references auth.users(id) on delete cascade,
  taller_id uuid references talleres(id) on delete cascade,
  rol text not null default 'owner',
  primary key (user_id, taller_id)
);

create table llamadas (
  id bigint generated always as identity primary key,
  taller_id uuid references talleres(id) not null,
  call_id text unique,            -- id de Retell (upsert por este campo)
  direccion direccion_llamada not null default 'saliente',
  estado estado_llamada not null default 'programada',
  to_number text,
  from_number text,
  duracion_ms integer,
  motivo_desconexion text,
  -- categoría de intención; los valores válidos dependen del tipo de taller
  -- (mecanica: cita, presupuesto, estado_vehiculo, consulta, otro
  --  recambios: disponibilidad_pieza, precio, pedido, consulta, otro)
  categoria text,
  transcript text,
  resumen text,
  event_id text,                  -- id del evento de Google Calendar (anti-duplicados)
  iniciada_at timestamptz,
  created_at timestamptz default now()
);

create table citas (
  id bigint generated always as identity primary key,
  taller_id uuid references talleres(id) not null,
  cliente_nombre text,
  cliente_telefono text,
  fecha_hora timestamptz not null,
  origen text default 'calendar',  -- calendar | llamada_ia | manual
  recordatorio_enviado boolean default false,
  created_at timestamptz default now()
);

-- Row Level Security: cada usuario solo ve los talleres a los que está
-- asociado en usuarios_taller. n8n escribe con la service_role key, que
-- bypassa RLS, así que no necesita política propia.

alter table talleres enable row level security;
alter table llamadas enable row level security;
alter table citas enable row level security;
alter table usuarios_taller enable row level security;

create policy "Ver mis talleres" on talleres
  for select using (
    id in (select taller_id from usuarios_taller where user_id = auth.uid())
  );

create policy "Ver llamadas de mis talleres" on llamadas
  for select using (
    taller_id in (select taller_id from usuarios_taller where user_id = auth.uid())
  );

create policy "Ver citas de mis talleres" on citas
  for select using (
    taller_id in (select taller_id from usuarios_taller where user_id = auth.uid())
  );

create policy "Ver mis asociaciones de taller" on usuarios_taller
  for select using (user_id = auth.uid());

create index idx_llamadas_taller_fecha on llamadas (taller_id, iniciada_at desc);
create index idx_citas_taller_fecha on citas (taller_id, fecha_hora);

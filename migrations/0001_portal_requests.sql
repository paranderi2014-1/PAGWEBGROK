-- Solicitudes del portal institucional: contacto y demostraciones.
create table if not exists portal_requests (
  id bigserial primary key,
  kind text not null,
  nombre text not null,
  email text not null,
  organizacion text,
  cargo text,
  telefono text,
  aplicacion text,
  aplicaciones text,
  usuarios text,
  necesidad text,
  tipo_consulta text,
  mensaje text,
  created_at timestamptz not null default now()
);

create index if not exists portal_requests_created_at_idx
  on portal_requests (created_at desc);

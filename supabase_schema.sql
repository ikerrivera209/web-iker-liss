-- =====================================================
-- Base de datos para la sección de Cartas (Iker & Liss)
-- Ejecuta este script en el SQL Editor de tu proyecto en Supabase
-- =====================================================

create table if not exists public.letters (
  id uuid primary key default gen_random_uuid(),
  sender text not null check (sender in ('iker', 'liss')),
  recipient text not null check (recipient in ('iker', 'liss')),
  month text not null,
  title text not null,
  content text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

-- Índice para mostrar las cartas más recientes primero
create index if not exists letters_created_at_idx
  on public.letters (created_at desc);

-- Permisos para el rol público (anon) y usuarios autenticados
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on table public.letters to anon, authenticated;

-- Habilitar Row Level Security (RLS)
alter table public.letters enable row level security;

-- Políticas para permitir leer, enviar, marcar como leída y borrar cartas desde la web
drop policy if exists "Permitir leer cartas" on public.letters;
create policy "Permitir leer cartas"
  on public.letters for select
  using (true);

drop policy if exists "Permitir enviar cartas" on public.letters;
create policy "Permitir enviar cartas"
  on public.letters for insert
  with check (sender <> recipient);

drop policy if exists "Permitir marcar carta como leida" on public.letters;
create policy "Permitir marcar carta como leida"
  on public.letters for update
  using (true)
  with check (true);

drop policy if exists "Permitir borrar cartas" on public.letters;
create policy "Permitir borrar cartas"
  on public.letters for delete
  using (true);

-- Activar sincronización en tiempo real para que lleguen al instante
do $$
begin
  alter publication supabase_realtime add table public.letters;
exception
  when duplicate_object then null;
end $$;

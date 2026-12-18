-- Jalankan sekali di Supabase: SQL Editor -> New query -> tempel -> Run
create table if not exists public.docs (
  col text not null,
  id text not null,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  primary key (col, id)
);
alter table public.docs replica identity full;
alter table public.docs enable row level security;
drop policy if exists "login boleh semua" on public.docs;
create policy "login boleh semua" on public.docs
  for all to authenticated using (true) with check (true);
alter publication supabase_realtime add table public.docs;

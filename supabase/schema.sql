create table if not exists public.vehicles (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  brand text,
  model text,
  body_type text,
  year int,
  km int,
  price int,
  fuel text,
  gear text,
  color text,
  expertise text default 'Belirtilmedi',
  sahibinden_url text,
  image_urls text[] default '{}',
  status text default 'active',
  created_at timestamptz default now()
);

alter table public.vehicles enable row level security;

drop policy if exists "public read vehicles" on public.vehicles;
create policy "public read vehicles" on public.vehicles
for select using (status in ('active','sold'));

-- ADVIK INFRA Supabase schema
-- Public read access: company_info, services, projects, equipment, gallery
-- Public insert access: contact_submissions only
-- No public update/delete access for protected tables

create table if not exists company_info (
  id uuid primary key default gen_random_uuid(),
  name text,
  category text,
  established integer,
  tagline text,
  nature_of_business text,
  description text,
  vision text,
  mission text,
  msme_registered text,
  pan_india text,
  location text,
  email text,
  phone text,
  created_at timestamptz default now()
);

create table if not exists services (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  short_description text,
  description text,
  icon text,
  is_active boolean default true,
  created_at timestamptz default now()
);

create table if not exists projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  client_name text,
  project_name text not null,
  scope_of_work text,
  location text,
  year text,
  project_value text,
  executed_value text,
  description text,
  category text,
  is_featured boolean default false,
  is_ongoing boolean default false,
  image_url text,
  is_active boolean default true,
  created_at timestamptz default now()
);

create table if not exists equipment (
  id uuid primary key default gen_random_uuid(),
  category text not null,
  name text not null,
  quantity text not null,
  icon text,
  is_active boolean default true,
  created_at timestamptz default now()
);

create table if not exists gallery (
  id uuid primary key default gen_random_uuid(),
  image_url text not null,
  alt_text text,
  display_order integer default 0,
  is_active boolean default true,
  created_at timestamptz default now()
);

create table if not exists contact_submissions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  company text,
  message text not null,
  created_at timestamptz default now()
);

alter table company_info enable row level security;
alter table services enable row level security;
alter table projects enable row level security;
alter table equipment enable row level security;
alter table gallery enable row level security;
alter table contact_submissions enable row level security;

create policy "Public can read company info"
on public
for select
using (true)
with check (false);

create policy "Public can read services"
on public
for select
using (true)
with check (false);

create policy "Public can read projects"
on public
for select
using (true)
with check (false);

create policy "Public can read equipment"
on public
for select
using (true)
with check (false);

create policy "Public can read gallery"
on public
for select
using (true)
with check (false);

create policy "Public can insert contact submissions"
on public
for insert
with check (true);

create policy "No public update on company info"
on public
for update
using (false)
with check (false);

create policy "No public update on services"
on public
for update
using (false)
with check (false);

create policy "No public update on projects"
on public
for update
using (false)
with check (false);

create policy "No public update on equipment"
on public
for update
using (false)
with check (false);

create policy "No public update on gallery"
on public
for update
using (false)
with check (false);

create policy "No public update on contact submissions"
on public
for update
using (false)
with check (false);

create policy "No public delete on company info"
on public
for delete
using (false);

create policy "No public delete on services"
on public
for delete
using (false);

create policy "No public delete on projects"
on public
for delete
using (false);

create policy "No public delete on equipment"
on public
for delete
using (false);

create policy "No public delete on gallery"
on public
for delete
using (false);

create policy "No public delete on contact submissions"
on public
for delete
using (false);

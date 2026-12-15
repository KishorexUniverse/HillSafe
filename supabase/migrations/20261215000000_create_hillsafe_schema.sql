create extension if not exists pgcrypto;

create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  image_name text not null,
  image_type text not null check (image_type in ('road', 'satellite')),
  original_image_path text not null,
  location_name text,
  latitude numeric(9, 6) check (latitude is null or (latitude between -90 and 90)),
  longitude numeric(9, 6) check (longitude is null or (longitude between -180 and 180)),
  description text,
  analysis_status text not null default 'pending'
    check (analysis_status in ('pending', 'processing', 'completed', 'failed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.analysis_results (
  id uuid primary key default gen_random_uuid(),
  report_id uuid not null unique references public.reports(id) on delete cascade,
  road_damage_data jsonb,
  landslide_data jsonb,
  risk_assessment_data jsonb,
  annotated_image_path text,
  model_version text,
  analyzed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists reports_analysis_status_idx
  on public.reports (analysis_status);

create index if not exists reports_created_at_idx
  on public.reports (created_at desc);

create index if not exists reports_coordinates_idx
  on public.reports (latitude, longitude)
  where latitude is not null and longitude is not null;

create index if not exists analysis_results_report_id_idx
  on public.analysis_results (report_id);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_reports_updated_at on public.reports;
create trigger set_reports_updated_at
before update on public.reports
for each row execute function public.set_updated_at();

drop trigger if exists set_analysis_results_updated_at on public.analysis_results;
create trigger set_analysis_results_updated_at
before update on public.analysis_results
for each row execute function public.set_updated_at();

alter table public.reports enable row level security;
alter table public.analysis_results enable row level security;

drop policy if exists "Anonymous users can read reports" on public.reports;
create policy "Anonymous users can read reports"
on public.reports
for select
to anon
using (true);

drop policy if exists "Anonymous users can create reports" on public.reports;
create policy "Anonymous users can create reports"
on public.reports
for insert
to anon
with check (true);

drop policy if exists "Anonymous users can read analysis results" on public.analysis_results;
create policy "Anonymous users can read analysis results"
on public.analysis_results
for select
to anon
using (true);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'hillsafe-images',
  'hillsafe-images',
  true,
  10485760,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public read access to HillSafe images" on storage.objects;
create policy "Public read access to HillSafe images"
on storage.objects
for select
to anon
using (bucket_id = 'hillsafe-images');

drop policy if exists "Anonymous users can upload HillSafe images" on storage.objects;
create policy "Anonymous users can upload HillSafe images"
on storage.objects
for insert
to anon
with check (bucket_id = 'hillsafe-images');

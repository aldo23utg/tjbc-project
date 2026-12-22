-- ============================================================================
-- Skema Database & Storage Supabase untuk CMS Website TJBC
-- Jalankan script ini di Supabase Dashboard -> SQL Editor
-- ============================================================================

-- 1. Tabel tunggal ringan untuk menyimpan konten Landing Page, Layanan, dan Karir
create table if not exists public.site_content (
  key text primary key check (key in ('landing', 'layanan', 'karir')),
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- 2. Aktifkan Row Level Security (RLS)
alter table public.site_content enable row level security;

-- Izinkan pembacaan publik (dipakai saat build & On-Demand ISR Next.js)
drop policy if exists "Allow public read site_content" on public.site_content;
create policy "Allow public read site_content"
  on public.site_content
  for select
  to anon, authenticated
  using (true);

-- Catatan: Penulisan (INSERT/UPDATE) dilakukan dari server Next.js (/api/admin/konten)
-- menggunakan SUPABASE_SERVICE_ROLE_KEY yang melewati RLS secara aman setelah sesi HMAC Admin tervalidasi.

-- 3. Bucket Storage publik untuk gambar Hero / aset CMS
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'public-assets',
  'public-assets',
  true,
  5242880, -- Maks 5 MB per gambar
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Allow public read public-assets" on storage.objects;
create policy "Allow public read public-assets"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'public-assets');

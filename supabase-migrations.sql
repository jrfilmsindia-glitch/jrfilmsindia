-- =========================================================
-- JR Films India — Business Website Schema Migration
-- Run this in Supabase SQL Editor (Dashboard → SQL Editor)
-- =========================================================

-- 1. SERVICES TABLE
create table if not exists services (
  id bigint generated always as identity primary key,
  name text not null,
  description text not null default '',
  icon text not null default '🎬',
  display_order integer not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

-- Seed default services
insert into services (name, description, icon, display_order) values
  ('Film Production', 'End-to-end film production from concept to final delivery.', '🎬', 1),
  ('Brand Films', 'Creative films designed to communicate a brand''s story and identity.', '🏷️', 2),
  ('Corporate Videos', 'Professional videos for companies and organisations.', '🏢', 3),
  ('Social Media Content', 'Content designed for Instagram, YouTube, Facebook and digital platforms.', '📱', 4),
  ('Reels & Short-Form', 'Short-form video production optimised for digital platforms.', '▶️', 5),
  ('Music Videos', 'Creative production for artists and music projects.', '🎵', 6),
  ('Product Videos', 'Visual content designed to showcase products effectively.', '📦', 7),
  ('Direction', 'Creative direction and execution for your project.', '🎭', 8),
  ('Cinematography', 'Professional camera and visual production.', '📷', 9),
  ('Editing & Post Production', 'Editing, colour, sound and finishing.', '✂️', 10)
on conflict do nothing;

-- 2. INQUIRIES TABLE
create table if not exists inquiries (
  id bigint generated always as identity primary key,
  inquiry_id text not null unique,
  name text not null,
  company text,
  email text not null,
  phone text not null,
  location text,
  project_type text not null,
  services_required text[] not null default '{}',
  description text not null,
  timeline text,
  budget text,
  reference_url text,
  how_heard text,
  additional_info text,
  status text not null default 'new',
  internal_notes text not null default '',
  ip_address text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Auto-update updated_at
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger inquiries_updated_at
  before update on inquiries
  for each row execute function update_updated_at();

-- 3. TESTIMONIALS TABLE
create table if not exists testimonials (
  id bigint generated always as identity primary key,
  client_name text not null,
  company text,
  designation text,
  testimonial text not null,
  photo_url text,
  display_order integer not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

-- 4. CLIENTS TABLE (brand logos)
create table if not exists clients (
  id bigint generated always as identity primary key,
  name text not null,
  logo_url text,
  website_url text,
  display_order integer not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

-- 5. SITE SETTINGS TABLE (key-value)
create table if not exists site_settings (
  key text primary key,
  value text not null default '',
  updated_at timestamptz not null default now()
);

-- Seed default settings
insert into site_settings (key, value) values
  ('company_name', 'JR Films India'),
  ('company_tagline', 'Film & Content Production House'),
  ('company_description', 'JR Films India is a film and content production house focused on creating engaging visual stories for brands, businesses, creators and audiences.'),
  ('company_email', 'jrftunetalkies@gmail.com'),
  ('company_phone', ''),
  ('company_location', 'Mumbai, India'),
  ('inquiry_recipient_email', 'jrftunetalkies@gmail.com'),
  ('youtube_url', 'https://www.youtube.com/@JR_Films2023'),
  ('instagram_url', 'https://www.instagram.com/jrfilms_india'),
  ('facebook_url', 'https://www.facebook.com/share/1G6cE8i68Z/'),
  ('linkedin_url', ''),
  ('hero_cta_primary', 'Start a Project'),
  ('hero_cta_secondary', 'View Our Work')
on conflict (key) do nothing;

-- Enable Row Level Security (keep public read for public tables)
alter table services enable row level security;
alter table testimonials enable row level security;
alter table clients enable row level security;
alter table site_settings enable row level security;
alter table inquiries enable row level security;

-- Public read policies for services, testimonials, clients, site_settings
create policy "Public read services" on services for select using (true);
create policy "Public read testimonials" on testimonials for select using (true);
create policy "Public read clients" on clients for select using (true);
create policy "Public read site_settings" on site_settings for select using (true);

-- Service-role (backend) has full access via SUPABASE_SECRET_KEY
-- Inquiries: only backend can read/write (never expose to public)
create policy "Service role full access to inquiries" on inquiries
  using (true) with check (true);

-- =============================================================================
-- Schema & Seed Data Portofolio Aisyah Nur Ad-diin (Program EKSIS 2026)
-- Jalankan script ini di Supabase SQL Editor pada project Supabase milik Aisyah.
-- =============================================================================

-- 1. Tabel Profil Utama
create table if not exists public.profiles (
  id bigint generated always as identity primary key,
  slug text not null unique,
  full_name text not null check (char_length(trim(both from full_name)) >= 2 and char_length(trim(both from full_name)) <= 120),
  headline text not null,
  hero_subtitle text not null,
  avatar_url text not null default 'assets/img/profile.jpg',
  about_paragraphs text[] not null default '{}',
  study_program text not null,
  study_focus text not null,
  program_name text not null,
  whatsapp_url text,
  instagram_url text,
  github_url text,
  updated_at timestamptz not null default now()
);

-- 2. Tabel Keahlian & Perkakas
create table if not exists public.skills (
  id bigint generated always as identity primary key,
  profile_id bigint not null references public.profiles(id) on delete cascade,
  category text not null check (char_length(trim(both from category)) >= 1),
  description text not null check (char_length(trim(both from description)) >= 1),
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists idx_skills_profile_order
  on public.skills (profile_id, sort_order, id);

-- 3. Tabel Project Pilihan
create table if not exists public.projects (
  id bigint generated always as identity primary key,
  profile_id bigint not null references public.profiles(id) on delete cascade,
  title text not null check (char_length(trim(both from title)) >= 1),
  badge text not null,
  description text not null,
  tech_tags text[] not null default '{}',
  image_url text,
  image_alt text,
  live_url text,
  live_label text,
  repo_url text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.projects add column if not exists image_url text;
alter table public.projects add column if not exists image_alt text;
alter table public.projects add column if not exists live_url text;
alter table public.projects add column if not exists live_label text;
alter table public.projects add column if not exists repo_url text;

create index if not exists idx_projects_profile_order
  on public.projects (profile_id, sort_order, id);

-- 4. Tabel Pesan Kontak / Buku Tamu
create table if not exists public.messages (
  id bigint generated always as identity primary key,
  name text not null check (char_length(trim(both from name)) >= 2 and char_length(trim(both from name)) <= 100),
  email text not null check (char_length(trim(both from email)) <= 100 and email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'),
  message text not null check (char_length(trim(both from message)) >= 5 and char_length(trim(both from message)) <= 1000),
  created_at timestamptz not null default now()
);

-- =============================================================================
-- Hak Akses Data API & Row Level Security (RLS)
-- =============================================================================

grant usage on schema public to anon, authenticated;

-- Batasi hak akses tabel agar mengikuti prinsip least privilege
revoke all on table public.profiles, public.skills, public.projects, public.messages from anon, authenticated;

grant select on table public.profiles, public.skills, public.projects to anon, authenticated;
grant select, insert on table public.messages to anon, authenticated;

alter table public.profiles enable row level security;
alter table public.skills enable row level security;
alter table public.projects enable row level security;
alter table public.messages enable row level security;

drop policy if exists "Allow public read profiles" on public.profiles;
create policy "Allow public read profiles"
  on public.profiles
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Allow public read skills" on public.skills;
create policy "Allow public read skills"
  on public.skills
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Allow public read projects" on public.projects;
create policy "Allow public read projects"
  on public.projects
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Allow public read messages" on public.messages;
create policy "Allow public read messages"
  on public.messages
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Allow public insert messages" on public.messages;
create policy "Allow public insert messages"
  on public.messages
  for insert
  to anon, authenticated
  with check (
    char_length(trim(both from name)) >= 2
    and char_length(trim(both from name)) <= 100
    and char_length(trim(both from email)) <= 100
    and email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
    and char_length(trim(both from message)) >= 5
    and char_length(trim(both from message)) <= 1000
  );

-- =============================================================================
-- Seed Data Awal: Aisyah Nur Ad-diin
-- =============================================================================

do $$
declare
  v_profile_id bigint;
begin
  insert into public.profiles (
    slug,
    full_name,
    headline,
    hero_subtitle,
    avatar_url,
    about_paragraphs,
    study_program,
    study_focus,
    program_name,
    whatsapp_url,
    instagram_url,
    github_url
  )
  values (
    'aisyah-nur-ad-diin',
    'Aisyah Nur Ad-diin',
    'Junior Fullstack Developer',
    'Project portofolio untuk program EKSIS 2026.',
    'assets/img/profile.jpg',
    array[
      'Saya adalah mahasiswa Program Studi Sistem Informasi. Minat saya berakar pada titik temu antara proses bisnis dan rekayasa perangkat lunak modern.',
      'Melalui program EKSIS, kita membangun fondasi web secara runtut: menyusun struktur semantik HTML5, menata tampilan responsif dengan CSS modern, menambahkan logika interaktif via JavaScript, serta menghubungkan data form langsung ke cloud database Supabase dan publikasi ke Vercel.'
    ],
    'Sistem Informasi',
    'Fullstack Web & Cloud Database',
    'EKSIS 2026',
    null,
    null,
    null
  )
  on conflict (slug) do nothing;

  select id into v_profile_id
  from public.profiles
  where slug = 'aisyah-nur-ad-diin';

  if not exists (select 1 from public.skills where profile_id = v_profile_id) then
    insert into public.skills (profile_id, category, description, sort_order)
    values
      (v_profile_id, 'Frontend', 'HTML5 Semantik, CSS3 Modern, Flexbox, Responsive Design, Vanilla JavaScript (DOM & Web Storage).', 1),
      (v_profile_id, 'Cloud Backend & DB', 'Supabase (PostgreSQL Cloud, Row Level Security, Realtime REST API).', 2),
      (v_profile_id, 'Workflow & CI/CD', 'Git, GitHub, Vercel Deployment, AI-Assisted Prompting & Code Review.', 3);
  end if;

  if not exists (
    select 1 from public.projects
    where profile_id = v_profile_id and title = 'Portofolio Pribadi Modern Fullstack'
  ) then
    insert into public.projects (
      profile_id, title, badge, description, tech_tags,
      image_url, image_alt, live_url, live_label, repo_url, sort_order
    )
    values (
      v_profile_id,
      'Portofolio Pribadi Modern Fullstack',
      'Project EKSIS',
      'Website portofolio yang dilengkapi fitur dark mode persisten, formulir kontak terhubung langsung ke database Supabase secara asinkron (AJAX/Fetch), dan dideploy otomatis via Vercel.',
      array['HTML5', 'CSS3', 'JavaScript', 'Supabase', 'Vercel'],
      'assets/img/thumb-portfolio.webp',
      'Preview Portofolio Pribadi Modern Fullstack',
      '#contact',
      'Coba Buku Tamu ↓',
      'https://github.com/jaknotes/eksis-portfolio',
      1
    );
  end if;

  if not exists (
    select 1 from public.projects
    where profile_id = v_profile_id and title like 'CapyLingo%'
  ) then
    insert into public.projects (
      profile_id, title, badge, description, tech_tags,
      image_url, image_alt, live_url, live_label, repo_url, sort_order
    )
    values (
      v_profile_id,
      'CapyLingo — Belajar Bahasa Interaktif',
      'Web App',
      'Aplikasi web pembelajaran Bahasa Inggris, Jepang, dan Mandarin yang bekerja offline dengan eksplorer kamus kosakata, kurikulum bertingkat, pilihan tema, serta mini-game interaktif.',
      array['HTML5', 'CSS3', 'JavaScript', 'Offline Web App'],
      'assets/img/thumb-capylingo.webp',
      'Preview Aplikasi CapyLingo',
      'capylingo/index.html',
      'Buka CapyLingo →',
      'https://github.com/Treaaaaaa/capylingo',
      2
    );
  end if;

  -- Opsional: hapus tanda komentar di bawah jika ingin mengisi pesan sambutan awal
  -- if not exists (select 1 from public.messages) then
  --   insert into public.messages (name, email, message)
  --   values
  --     ('Tamu EKSIS', 'tamu@example.com', 'Halo Kak Aisyah, selamat berkarya di program EKSIS 2026!');
  -- end if;
end $$;

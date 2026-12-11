-- Jalankan sekali di Supabase → SQL Editor → New query → Run
create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 40),
  role text not null default '' check (char_length(role) <= 40),
  message text not null check (char_length(message) between 2 and 500),
  color text not null default 'yellow' check (color in ('yellow', 'pink', 'blue', 'green')),
  ip_hash text,
  created_at timestamptz not null default now()
);

create index if not exists comments_created_at_idx on public.comments (created_at desc);
create index if not exists comments_ip_idx on public.comments (ip_hash, created_at desc);

-- Kunci tabel: hanya server (api/comments.js) yang boleh baca/tulis
alter table public.comments enable row level security;

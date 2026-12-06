-- Contact Messages table for Personal Portfolio
-- Run this SQL in your Supabase Project -> SQL Editor

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(trim(full_name)) >= 2 and char_length(full_name) <= 120),
  email text not null check (char_length(trim(email)) >= 5 and char_length(email) <= 254),
  subject text not null check (char_length(trim(subject)) >= 3 and char_length(subject) <= 200),
  message text not null check (char_length(trim(message)) >= 10 and char_length(message) <= 5000),
  created_at timestamptz not null default now(),
  status text not null default 'Unread' check (status in ('Unread', 'Read', 'Replied'))
);

create index if not exists idx_contact_messages_created_at
  on public.contact_messages (created_at desc);

create index if not exists idx_contact_messages_status
  on public.contact_messages (status);

-- Enable Row Level Security (RLS)
alter table public.contact_messages enable row level security;

-- Table-level privileges for Supabase API roles
grant usage on schema public to anon, authenticated;
grant insert on table public.contact_messages to anon, authenticated;
grant select, update, delete on table public.contact_messages to authenticated;

-- Drop existing policies if re-running this script
drop policy if exists "Allow public visitors to insert contact messages" on public.contact_messages;
drop policy if exists "Allow authenticated admin to view contact messages" on public.contact_messages;
drop policy if exists "Allow authenticated admin to update contact messages" on public.contact_messages;
drop policy if exists "Allow authenticated admin to delete contact messages" on public.contact_messages;

-- 1. Public visitors can INSERT messages only (forced to 'Unread' status)
create policy "Allow public visitors to insert contact messages"
  on public.contact_messages
  for insert
  to anon, authenticated
  with check (status = 'Unread');

-- 2. Only authenticated admin users can SELECT messages
-- Note: Disable public signups in Supabase Auth -> Providers -> Email
-- so only the admin account you create in Supabase Dashboard can authenticate.
create policy "Allow authenticated admin to view contact messages"
  on public.contact_messages
  for select
  to authenticated
  using (true);

-- 3. Only authenticated admin users can UPDATE message status
create policy "Allow authenticated admin to update contact messages"
  on public.contact_messages
  for update
  to authenticated
  using (true)
  with check (status in ('Unread', 'Read', 'Replied'));

-- 4. Only authenticated admin users can DELETE messages
create policy "Allow authenticated admin to delete contact messages"
  on public.contact_messages
  for delete
  to authenticated
  using (true);

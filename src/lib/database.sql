-- Run this in your Supabase SQL editor

create table if not exists habits (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  goal integer not null default 30,
  color text not null default '#7aaa7a',
  created_at timestamp with time zone default now(),
  user_id text
);

create table if not exists habit_logs (
  id uuid default gen_random_uuid() primary key,
  habit_id uuid references habits(id) on delete cascade,
  date date not null,
  completed boolean not null default false,
  created_at timestamp with time zone default now(),
  unique(habit_id, date)
);

-- Enable Row Level Security (optional, for multi-user)
alter table habits enable row level security;
alter table habit_logs enable row level security;

-- Public access policy (for MVP without auth)
create policy "Allow all" on habits for all using (true) with check (true);
create policy "Allow all" on habit_logs for all using (true) with check (true);

-- Run in Supabase > SQL Editor
create table public.budgets (
  user_id uuid primary key references auth.users on delete cascade,
  monthly numeric(12,2) not null check (monthly > 0)
);
create table public.expenses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  category text not null check (char_length(category) between 1 and 40),
  amount numeric(12,2) not null check (amount > 0 and amount < 10000000),
  created_at timestamptz not null default now()
);
create index on public.expenses (user_id, created_at desc);

alter table public.budgets  enable row level security;
alter table public.expenses enable row level security;

create policy "own budget"   on public.budgets  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own expenses" on public.expenses for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Create business-related tables for the app

-- Income/Revenue tracking
create table if not exists public.income_records (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  amount decimal(12,2) not null,
  description text,
  category text,
  date date not null default current_date,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Expenses tracking
create table if not exists public.expenses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  amount decimal(12,2) not null,
  description text,
  category text,
  date date not null default current_date,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Business goals/targets
create table if not exists public.business_goals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  target_amount decimal(12,2),
  current_amount decimal(12,2) default 0,
  target_date date,
  status text default 'active' check (status in ('active', 'completed', 'paused')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS for all business tables
alter table public.income_records enable row level security;
alter table public.expenses enable row level security;
alter table public.business_goals enable row level security;

-- RLS policies for income_records
create policy "income_records_select_own"
  on public.income_records for select
  using (auth.uid() = user_id);

create policy "income_records_insert_own"
  on public.income_records for insert
  with check (auth.uid() = user_id);

create policy "income_records_update_own"
  on public.income_records for update
  using (auth.uid() = user_id);

create policy "income_records_delete_own"
  on public.income_records for delete
  using (auth.uid() = user_id);

-- RLS policies for expenses
create policy "expenses_select_own"
  on public.expenses for select
  using (auth.uid() = user_id);

create policy "expenses_insert_own"
  on public.expenses for insert
  with check (auth.uid() = user_id);

create policy "expenses_update_own"
  on public.expenses for update
  using (auth.uid() = user_id);

create policy "expenses_delete_own"
  on public.expenses for delete
  using (auth.uid() = user_id);

-- RLS policies for business_goals
create policy "business_goals_select_own"
  on public.business_goals for select
  using (auth.uid() = user_id);

create policy "business_goals_insert_own"
  on public.business_goals for insert
  with check (auth.uid() = user_id);

create policy "business_goals_update_own"
  on public.business_goals for update
  using (auth.uid() = user_id);

create policy "business_goals_delete_own"
  on public.business_goals for delete
  using (auth.uid() = user_id);

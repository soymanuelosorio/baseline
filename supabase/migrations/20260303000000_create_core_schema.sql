-- Create users table
create table if not exists users (
  id uuid primary key references auth.users(id),
  email text not null,
  full_name text,
  country text default 'CO',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Create financial_scenarios table
create table if not exists financial_scenarios (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete cascade,
  name text not null,
  city text not null,
  housing numeric default 0,
  daily_life numeric default 0,
  commitments numeric default 0,
  others numeric default 0,
  total_monthly_expenses numeric default 0,
  is_active boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Create job_offers table
create table if not exists job_offers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete cascade,
  scenario_id uuid references financial_scenarios(id) on delete set null,
  label text,
  city text not null,
  gross_salary numeric not null,
  salary_type text check (salary_type in ('ordinary', 'integral')),
  net_salary numeric,
  difference_abs numeric,
  difference_rel numeric,
  verdict text,
  notes text,
  created_at timestamptz default now()
);

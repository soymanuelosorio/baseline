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

-- Trigger for updated_at
create or replace function update_updated_at_column()
returns trigger as $$
begin
    new.updated_at = now();
    return new;
end;
$$ language plpgsql;

create trigger update_users_updated_at before update on users for each row execute procedure update_updated_at_column();
create trigger update_financial_scenarios_updated_at before update on financial_scenarios for each row execute procedure update_updated_at_column();

-- Trigger to create public.users profile on auth.users signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
    insert into public.users (id, email, full_name)
    values (new.id, new.email, new.raw_user_meta_data->>'full_name');
    return new;
end;
$$ language plpgsql;

create trigger on_auth_user_created
    after insert on auth.users
    for each row execute procedure public.handle_new_user();

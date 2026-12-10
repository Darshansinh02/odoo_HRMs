-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- PROFILES TABLE (Public profiles for users)
create table public.profiles (
  id uuid references auth.users on delete cascade not null primary key,
  email text,
  role text default 'employee' check (role in ('admin', 'employee', 'hr')),
  full_name text,
  department text,
  avatar_url text,
  phone text,
  address text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS for Profiles
alter table public.profiles enable row level security;
create policy "Public profiles are viewable by everyone" on public.profiles for select using (true);
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);

-- ATTENDANCE TABLE
create table public.attendance (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) not null,
  date date not null,
  check_in time,
  check_out time,
  duration text,
  status text check (status in ('Present', 'Absent', 'Half Day', 'Leave')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS for Attendance
alter table public.attendance enable row level security;
create policy "Users can view own attendance" on public.attendance for select using (auth.uid() = user_id);
create policy "Admins can view all attendance" on public.attendance for select using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);
create policy "Users can insert own attendance" on public.attendance for insert to authenticated
  with check (auth.uid() = user_id);
create policy "Users can update own attendance" on public.attendance for update to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- LEAVE REQUESTS TABLE
create table public.leave_requests (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) not null,
  start_date date not null,
  end_date date not null,
  leave_type text not null,
  reason text,
  status text default 'Pending' check (status in ('Pending', 'Approved', 'Rejected')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS for Leave Requests
alter table public.leave_requests enable row level security;
create policy "Users can view own leaves" on public.leave_requests for select using (auth.uid() = user_id);
create policy "Users can insert own leaves" on public.leave_requests for insert with check (auth.uid() = user_id);
create policy "Admins can view all leaves" on public.leave_requests for select using (
  exists (select 1 from public.profiles where id = auth.uid() and role in ('admin', 'hr'))
);
create policy "Admins can update leaves" on public.leave_requests for update using (
  exists (select 1 from public.profiles where id = auth.uid() and role in ('admin', 'hr'))
);

-- PAYROLL TABLE
create table public.payroll (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) not null,
  month text not null,
  year int not null,
  amount numeric(10, 2) not null,
  status text default 'Processed',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS for Payroll
alter table public.payroll enable row level security;
create policy "Users can view own payroll" on public.payroll for select using (auth.uid() = user_id);
create policy "Admins can manage payroll" on public.payroll for all using (
  exists (select 1 from public.profiles where id = auth.uid() and role in ('admin', 'hr'))
);

-- Trigger to create profile on signup
create function public.handle_new_user() 
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name, role)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name', 
          coalesce(new.raw_user_meta_data->>'role', 'employee'));
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

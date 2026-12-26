-- Solenne — target Supabase schema (not yet applied).
-- The current app is a front-end demo with mock data held in browser memory.
-- This file documents the intended relational model so the demo store and
-- services/authService.js can be swapped for Supabase Auth + Postgres later.
--
-- Conventions
--   * auth.users.id is the single identity for customers, distributors and staff.
--   * Roles live in public.profiles.role (never in user-editable metadata).
--   * Money values are numeric(12,2); PV values are integer.
--   * Every business table is protected by row level security.

create type public.app_role as enum ('customer', 'distributor', 'admin');
create type public.distributor_status as enum ('pending_approval', 'approved', 'rejected');
create type public.order_status as enum ('processing', 'shipped', 'delivered', 'cancelled');
create type public.commission_status as enum ('pending_clearance', 'approved', 'paid', 'void');
create type public.withdrawal_status as enum ('pending_review', 'approved', 'paid', 'rejected');
create type public.verification_status as enum ('not_submitted', 'in_review', 'approved', 'rejected');

-- Helper: read the caller's role from profiles without recursive RLS.
create or replace function public.current_app_role()
returns public.app_role
language sql stable security definer set search_path = public
as $$
  select role from public.profiles where id = auth.uid();
$$;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role public.app_role not null default 'customer',
  full_name text not null,
  email text not null unique,
  phone text,
  created_at timestamptz not null default now()
);

create table public.customers (
  profile_id uuid primary key references public.profiles(id) on delete cascade,
  customer_code text not null unique,          -- e.g. SC-1024
  address text, city text, postal_code text, country text,
  loyalty_tier text not null default 'Bronze',
  points integer not null default 0,
  status text not null default 'active' check (status in ('active', 'inactive')),
  joined_at date not null default current_date
);

create table public.distributors (
  profile_id uuid primary key references public.profiles(id) on delete cascade,
  distributor_code text not null unique,       -- e.g. PT-1042
  sponsor_id uuid references public.distributors(profile_id),
  rank text not null default 'New partner',
  status public.distributor_status not null default 'pending_approval',
  country text,
  address text, city text, postal_code text,
  referral_code text not null unique,          -- e.g. JORDAN-WELLNESS
  referral_slug text not null unique,
  bio text,
  applied_at timestamptz not null default now(),
  reviewed_at timestamptz,
  reviewed_by uuid references public.profiles(id)
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  category text not null check (category in ('Health & Wellness', 'Personal Care', 'Daily Essentials')),
  description text not null,
  size text not null,
  price numeric(12,2) not null check (price > 0),
  pv integer not null check (pv > 0),
  image_url text not null,
  highlights text[] not null default '{}',
  ingredients text,
  how_to_use text,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  order_code text not null unique,             -- e.g. SO-8931
  -- Guest demo orders may have no account; live checkout should require auth or email verification.
  customer_profile_id uuid references public.profiles(id),
  customer_name text not null,
  delivery jsonb not null,
  status public.order_status not null default 'processing',
  subtotal numeric(12,2) not null,
  shipping numeric(12,2) not null default 0,
  total numeric(12,2) not null,
  pv integer not null,
  distributor_id uuid references public.distributors(profile_id), -- attributed via referral code
  referral_code text,
  placed_at timestamptz not null default now()
);

create table public.order_items (
  id bigint generated always as identity primary key,
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id),
  name text not null,
  category text not null,
  quantity integer not null check (quantity > 0),
  unit_price numeric(12,2) not null,
  unit_pv integer not null
);

create table public.commission_rates (
  id integer primary key default 1 check (id = 1), -- single active demo configuration
  personal_rate numeric(5,2) not null default 20,
  level_rates numeric(5,2)[] not null default '{8,4,2,1,0.5}',
  is_approved boolean not null default false,     -- stays false until the official plan is approved
  updated_at timestamptz not null default now(),
  updated_by uuid references public.profiles(id)
);

create table public.commissions (
  id uuid primary key default gen_random_uuid(),
  commission_code text not null unique,        -- e.g. CM-1085
  order_id uuid not null references public.orders(id),
  order_item_id bigint references public.order_items(id),
  beneficiary_id uuid not null references public.distributors(profile_id),
  level integer not null default 0,            -- 0 = personal, 1..5 = unilevel override
  volume_pv integer not null,
  rate numeric(5,2) not null,
  amount numeric(12,2) not null,
  status public.commission_status not null default 'pending_clearance',
  created_at timestamptz not null default now(),
  -- Commissions may only be generated from product-sales volume.
  check (volume_pv > 0),
  check (amount >= 0)
);

create table public.verification_requests (
  id uuid primary key default gen_random_uuid(),
  distributor_id uuid not null unique references public.distributors(profile_id),
  legal_name text not null,
  country text,
  id_type text,
  status public.verification_status not null default 'not_submitted',
  documents jsonb not null default '[]',
  note text,
  submitted_at timestamptz,
  reviewed_at timestamptz,
  reviewed_by uuid references public.profiles(id)
);

create table public.withdrawals (
  id uuid primary key default gen_random_uuid(),
  withdrawal_code text not null unique,        -- e.g. WR-2047
  distributor_id uuid not null references public.distributors(profile_id),
  amount numeric(12,2) not null check (amount >= 50),
  method text not null,
  status public.withdrawal_status not null default 'pending_review',
  note text,
  requested_at timestamptz not null default now(),
  reviewed_at timestamptz,
  reviewed_by uuid references public.profiles(id)
);

create table public.site_content (
  key text primary key,
  value text not null,
  updated_at timestamptz not null default now()
);

create table public.contact_messages (
  id bigint generated always as identity primary key,
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  read boolean not null default false,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Row level security
-- ---------------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.customers enable row level security;
alter table public.distributors enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.commission_rates enable row level security;
alter table public.commissions enable row level security;
alter table public.verification_requests enable row level security;
alter table public.withdrawals enable row level security;
alter table public.site_content enable row level security;
alter table public.contact_messages enable row level security;

-- Profiles: read your own; admins read all. Writes go through server functions.
create policy "profiles_select_own" on public.profiles
  for select using (id = auth.uid() or public.current_app_role() = 'admin');

-- Customers: read and update only your own row. Admins manage all.
create policy "customers_select_own" on public.customers
  for select using (profile_id = auth.uid() or public.current_app_role() = 'admin');
create policy "customers_update_own" on public.customers
  for update using (profile_id = auth.uid() or public.current_app_role() = 'admin')
  with check (profile_id = auth.uid() or public.current_app_role() = 'admin');

-- Distributors: own row; approved partners can read partners they sponsor
-- (used for team overview); admins manage all. Registration is a server action.
create policy "distributors_select_own" on public.distributors
  for select using (
    profile_id = auth.uid()
    or sponsor_id = auth.uid()
    or public.current_app_role() = 'admin'
  );
create policy "distributors_update_own_profile" on public.distributors
  for update using (profile_id = auth.uid() or public.current_app_role() = 'admin')
  with check (profile_id = auth.uid() or public.current_app_role() = 'admin');
-- Team member lists (deeper levels, email addresses) should be served by a
-- security-definer RPC that verifies the caller belongs to the same organisation.

-- Products and site content are public read; only admins write.
create policy "products_public_read" on public.products
  for select using (true);
create policy "site_content_public_read" on public.site_content
  for select using (true);
create policy "products_admin_write" on public.products
  for all using (public.current_app_role() = 'admin')
  with check (public.current_app_role() = 'admin');
create policy "site_content_admin_write" on public.site_content
  for all using (public.current_app_role() = 'admin')
  with check (public.current_app_role() = 'admin');

-- Orders: customers see their own; distributors see attributed orders; admins all.
create policy "orders_select_scoped" on public.orders
  for select using (
    customer_profile_id = auth.uid()
    or distributor_id = auth.uid()
    or public.current_app_role() = 'admin'
  );
create policy "order_items_select_scoped" on public.order_items
  for select using (
    exists (
      select 1 from public.orders o
      where o.id = order_items.order_id
        and (o.customer_profile_id = auth.uid() or o.distributor_id = auth.uid() or public.current_app_role() = 'admin')
    )
  );
-- Orders and commissions are written only inside security-definer RPCs
-- (checkout, admin_order_status, commission_clearance) so totals, PV and
-- commission lines are always derived server-side.

-- Commissions: beneficiaries read their own; admins read all and update status.
create policy "commissions_select_scoped" on public.commissions
  for select using (beneficiary_id = auth.uid() or public.current_app_role() = 'admin');
create policy "commissions_admin_write" on public.commissions
  for all using (public.current_app_role() = 'admin')
  with check (public.current_app_role() = 'admin');

-- Commission rates: public read-only display; approvals handled server-side by admins.
create policy "commission_rates_public_read" on public.commission_rates
  for select using (true);
create policy "commission_rates_admin_write" on public.commission_rates
  for all using (public.current_app_role() = 'admin')
  with check (public.current_app_role() = 'admin');

-- Verification, withdrawals: own rows read; admin manages. Distributor submissions
-- go through RPCs that only update the caller's own record and reset status to in_review.
create policy "verification_select_scoped" on public.verification_requests
  for select using (distributor_id = auth.uid() or public.current_app_role() = 'admin');
create policy "verification_admin_write" on public.verification_requests
  for all using (public.current_app_role() = 'admin')
  with check (public.current_app_role() = 'admin');
create policy "withdrawals_select_scoped" on public.withdrawals
  for select using (distributor_id = auth.uid() or public.current_app_role() = 'admin');
create policy "withdrawals_admin_write" on public.withdrawals
  for all using (public.current_app_role() = 'admin')
  with check (public.current_app_role() = 'admin');

-- Contact messages: anyone may submit; only admins read, update or delete.
create policy "contact_messages_insert_public" on public.contact_messages
  for insert with check (length(name) between 2 and 120 and length(message) between 10 and 4000);
create policy "contact_messages_admin_all" on public.contact_messages
  for all using (public.current_app_role() = 'admin')
  with check (public.current_app_role() = 'admin');

-- ---------------------------------------------------------------------------
-- Planned RPCs (security definer, auth.uid() verified inside each function)
--   register_distributor(name, email, sponsor_code) -> reserves next PT code,
--     creates profile role 'distributor', status 'pending_approval', referral code.
--   admin_review_distributor(distributor_id, approve boolean)
--   place_order(delivery, referral_code) -> validates prices/PV from products,
--     creates order + items, inserts one commission line per eligible beneficiary
--     from product PV only (never from registration/recruitment).
--   admin_update_order_status(order_id, status) -> transitions processing ->
--     shipped -> delivered; voids commissions on cancellation; approves pending
--     clearance on delivery.
--   request_withdrawal(amount, method) -> requires approved verification and
--     sufficient cleared balance; minimum 50.
-- ---------------------------------------------------------------------------

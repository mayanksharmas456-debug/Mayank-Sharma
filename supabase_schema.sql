-- Tosty Café & Bakery — Supabase PostgreSQL Schema
-- Run this SQL once inside your Supabase Project -> SQL Editor.

create extension if not exists "pgcrypto";

-- 1. Customers Table
create table if not exists public.customers (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null unique,
  phone text,
  default_address text,
  loyalty_points integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Orders Table (linked to customers)
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_code text not null unique,
  customer_id uuid references public.customers(id) on delete set null,
  customer_name text not null,
  phone text not null,
  email text not null,
  fulfilment_type text not null check (fulfilment_type in ('delivery', 'takeaway')),
  address text,
  payment_method text not null check (payment_method in ('upi', 'card', 'cod')),
  items jsonb not null,
  subtotal integer not null,
  gst integer not null,
  delivery_fee integer not null,
  total integer not null,
  notes text,
  status text not null default 'confirmed',
  created_at timestamptz not null default now()
);

-- 3. Feedback & Customer Reviews Table
create table if not exists public.feedback_reviews (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text not null default 'Café Guest',
  rating integer not null check (rating between 1 and 5),
  ordered_item text not null default 'Bakery & Coffee Selection',
  comment text not null,
  initials text not null,
  review_date text not null,
  created_at timestamptz not null default now()
);

-- 4. Leads Table (Contact Form, Service & Catering Enquiries, Newsletter)
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  source text not null check (source in ('contact_form', 'service_enquiry', 'newsletter')),
  name text,
  email text,
  phone text,
  service_type text,
  event_date text,
  guest_count integer,
  message text,
  created_at timestamptz not null default now()
);

-- 5. Loyalty Club Members Table
create table if not exists public.loyalty_members (
  id uuid primary key default gen_random_uuid(),
  member_code text not null unique,
  full_name text not null,
  contact text not null,
  favourite_bake text not null,
  points_balance integer not null default 50,
  created_at timestamptz not null default now()
);

-- Indexes for fast lookup
create index if not exists idx_orders_created_at on public.orders (created_at desc);
create index if not exists idx_leads_source_created on public.leads (source, created_at desc);
create index if not exists idx_feedback_created_at on public.feedback_reviews (created_at desc);

-- Enable Row Level Security (browser anon access stays blocked; Express server uses service role key)
alter table public.customers enable row level security;
alter table public.orders enable row level security;
alter table public.feedback_reviews enable row level security;
alter table public.leads enable row level security;
alter table public.loyalty_members enable row level security;

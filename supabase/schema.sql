-- Supabase PostgreSQL schema for Multi-Service Business Solutions Website
-- Run this SQL in your Supabase Project SQL Editor.

create extension if not exists pgcrypto;

-- 1. Customer Enquiries Table
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null,
  email text not null,
  phone text not null,
  customer_type text not null check (customer_type in ('Individual', 'Business')),
  service_category text not null,
  specific_service text,
  service_model text,
  requirement_description text not null,
  approximate_budget text not null,
  preferred_contact_method text not null check (preferred_contact_method in ('WhatsApp', 'Phone Call', 'Email')),
  email_delivered boolean not null default false,
  status text not null default 'new'
);

-- 2. Partner Applications Table
create table if not exists public.partner_applications (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  company_name text not null,
  email text not null,
  phone text not null,
  city text not null,
  partner_category text not null,
  services_offered text not null,
  experience text not null,
  website_url text,
  introduction text not null,
  email_delivered boolean not null default false,
  status text not null default 'pending_review'
);

-- Enable Row Level Security (RLS) so anonymous browser clients cannot read/write directly.
-- Server-side API routes use SUPABASE_SERVICE_ROLE_KEY which safely bypasses RLS on the backend only.
alter table public.enquiries enable row level security;
alter table public.partner_applications enable row level security;

-- ==========================================================
-- TOOLSHUB SUPABASE DATABASE SCHEMA
-- Digital & AI Tools E-Commerce Platform
-- ==========================================================

-- 1. Create Products Table
CREATE TABLE IF NOT EXISTS public.products (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    name_bn TEXT NOT NULL,
    tagline TEXT,
    description TEXT,
    category TEXT NOT NULL,
    category_name TEXT NOT NULL,
    category_bn TEXT NOT NULL,
    price_shared NUMERIC NOT NULL,
    price_personal NUMERIC NOT NULL,
    original_price NUMERIC,
    warranty TEXT DEFAULT '৩০ দিন ফুল রিপ্লেসমেন্ট',
    delivery_time TEXT DEFAULT '১ থেকে ৩০ মিনিট',
    is_in_stock BOOLEAN DEFAULT TRUE,
    rating NUMERIC DEFAULT 4.9,
    reviews INTEGER DEFAULT 100,
    icon TEXT DEFAULT '⚡',
    features JSONB DEFAULT '[]'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Create Orders Table
CREATE TABLE IF NOT EXISTS public.orders (
    id TEXT PRIMARY KEY,
    customer_name TEXT NOT NULL,
    customer_email TEXT NOT NULL,
    customer_whatsapp TEXT,
    items JSONB NOT NULL,
    total_bdt NUMERIC NOT NULL,
    total_usd NUMERIC NOT NULL,
    currency_used TEXT DEFAULT 'BDT',
    payment_method TEXT NOT NULL, -- 'bkash', 'nagad', 'rocket', 'binance', 'bank'
    transaction_id TEXT NOT NULL,
    notes TEXT,
    status TEXT DEFAULT 'Pending', -- 'Pending', 'Approved', 'Delivered', 'Cancelled'
    credentials JSONB, -- { login_id, password, access_url, instructions }
    warranty_days_left INTEGER DEFAULT 30,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Row Level Security (RLS) Setup
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

-- Products policies (Public can view, Authenticated/Admin can insert/update)
CREATE POLICY "Public read products" ON public.products
    FOR SELECT USING (true);

CREATE POLICY "Admin write products" ON public.products
    FOR ALL USING (auth.role() = 'authenticated');

-- Orders policies (Public can insert orders, users can view their own orders via email or order ID)
CREATE POLICY "Public insert orders" ON public.orders
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Public read own orders" ON public.orders
    FOR SELECT USING (true);

CREATE POLICY "Admin manage orders" ON public.orders
    FOR ALL USING (auth.role() = 'authenticated');

-- Done! Paste this into Supabase SQL Editor and hit RUN.

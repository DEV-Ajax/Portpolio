-- SQL Schema for Cyber Portfolio
-- Run this in your Supabase SQL Editor

-- 1. Create Projects Table
CREATE TABLE IF NOT EXISTS projects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  tech_stack TEXT[],
  image_url TEXT,
  github_url TEXT,
  live_url TEXT,
  order_index INTEGER DEFAULT 0
);

-- 2. Create Experience Table
CREATE TABLE IF NOT EXISTS experience (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  role TEXT NOT NULL,
  company TEXT NOT NULL,
  location TEXT,
  period TEXT,
  description TEXT,
  order_index INTEGER DEFAULT 0
);

-- 3. Enable Row Level Security (RLS)
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE experience ENABLE ROW LEVEL SECURITY;

-- 4. Create Policies
-- Allow anyone to read
CREATE POLICY "Public Read Access" ON projects FOR SELECT USING (true);
CREATE POLICY "Public Read Access" ON experience FOR SELECT USING (true);

-- Allow only authenticated users (Admin) to modify
CREATE POLICY "Admin All Access" ON projects FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin All Access" ON experience FOR ALL USING (auth.role() = 'authenticated');

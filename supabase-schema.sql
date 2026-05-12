-- PROXY PROTOCOL: SUPABASE DATABASE SCHEMA

-- 1. Create Businesses Table
CREATE TABLE IF NOT EXISTS businesses (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  phone TEXT,
  category TEXT,
  status TEXT DEFAULT 'active',
  tagline TEXT,
  image_url TEXT,
  type TEXT CHECK (type IN ('TITAN', 'RISING_STAR', 'VISIONARY')) DEFAULT 'VISIONARY',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Create Media Analyses Table
CREATE TABLE IF NOT EXISTS media_analyses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  category TEXT,
  quality_score INTEGER,
  lighting_status TEXT,
  highlights TEXT[],
  enhancement_tips TEXT[],
  viral_style TEXT,
  summary TEXT,
  image_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Enable Row Level Security (RLS)
ALTER TABLE businesses ENABLE ROW LEVEL SECURITY;
ALTER TABLE media_analyses ENABLE ROW LEVEL SECURITY;

-- 4. Create Policies for Businesses
-- Allow anyone to read businesses (Public Network)
CREATE POLICY "Public Read Access" ON businesses FOR SELECT USING (true);

-- Allow users to manage their own business record
CREATE POLICY "Users Manage Own Business" ON businesses 
FOR ALL USING (auth.uid() = id);

-- 5. Create Policies for Media Analyses
-- Users can only see/manage their own analyses
CREATE POLICY "Users Manage Own Analyses" ON media_analyses
FOR ALL USING (auth.uid() = user_id);

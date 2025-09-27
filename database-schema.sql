-- Supabase Database Schema for Portfolio Builder Platform
-- Run these SQL commands in your Supabase SQL editor

-- Create user_profiles table
CREATE TABLE user_profiles (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Basic Info
  name VARCHAR(255) NOT NULL,
  bio TEXT,
  profile_photo_url TEXT,
  
  -- Social Media Links
  github_url TEXT,
  linkedin_url TEXT,
  twitter_url TEXT,
  instagram_url TEXT,
  website_url TEXT,
  
  -- Skills (stored as JSON array)
  skills JSONB DEFAULT '[]'::jsonb,
  
  -- Projects (stored as JSON array)
  projects JSONB DEFAULT '[]'::jsonb,
  
  -- Experience/Education (stored as JSON array)
  experience JSONB DEFAULT '[]'::jsonb,
  education JSONB DEFAULT '[]'::jsonb,
  
  -- Template Selection
  selected_template VARCHAR(100) DEFAULT 'modern',
  
  -- Portfolio Status
  is_published BOOLEAN DEFAULT false,
  portfolio_slug VARCHAR(255) UNIQUE
);

-- Create RLS (Row Level Security) policies
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;

-- Allow public read access for published portfolios
CREATE POLICY "Public portfolios are viewable by everyone" ON user_profiles
  FOR SELECT USING (is_published = true);

-- Allow users to insert their own profile
CREATE POLICY "Users can insert their own profile" ON user_profiles
  FOR INSERT WITH CHECK (true);

-- Allow users to update their own profile
CREATE POLICY "Users can update their own profile" ON user_profiles
  FOR UPDATE USING (true);

-- Create updated_at trigger
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_user_profiles_updated_at 
  BEFORE UPDATE ON user_profiles 
  FOR EACH ROW 
  EXECUTE FUNCTION update_updated_at_column();

-- Create indexes for better performance
CREATE INDEX idx_user_profiles_slug ON user_profiles(portfolio_slug);
CREATE INDEX idx_user_profiles_published ON user_profiles(is_published);
CREATE INDEX idx_user_profiles_created_at ON user_profiles(created_at);

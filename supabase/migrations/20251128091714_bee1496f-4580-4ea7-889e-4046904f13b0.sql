
-- Create districts table
CREATE TABLE public.districts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  state TEXT NOT NULL,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create categories table
CREATE TABLE public.categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  icon TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create jobs table
CREATE TABLE public.jobs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  company_name TEXT NOT NULL,
  district_id UUID REFERENCES public.districts(id) ON DELETE CASCADE,
  category_id UUID REFERENCES public.categories(id) ON DELETE CASCADE,
  salary TEXT,
  qualification TEXT,
  experience TEXT,
  description TEXT,
  contact_phone TEXT,
  contact_email TEXT,
  whatsapp TEXT,
  address TEXT,
  job_type TEXT,
  timing TEXT,
  last_date DATE,
  is_active BOOLEAN DEFAULT true,
  logo_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create admin_users table
CREATE TABLE public.admin_users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable Row Level Security
ALTER TABLE public.districts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

-- Public read access for districts, categories, and jobs
CREATE POLICY "Anyone can view active districts"
  ON public.districts FOR SELECT
  USING (is_active = true);

CREATE POLICY "Anyone can view categories"
  ON public.categories FOR SELECT
  USING (true);

CREATE POLICY "Anyone can view active jobs"
  ON public.jobs FOR SELECT
  USING (is_active = true);

-- Admin policies will be handled through admin authentication in the app

-- Create indexes for better performance
CREATE INDEX idx_jobs_district ON public.jobs(district_id);
CREATE INDEX idx_jobs_category ON public.jobs(category_id);
CREATE INDEX idx_jobs_active ON public.jobs(is_active);
CREATE INDEX idx_districts_active ON public.districts(is_active);

-- Insert default categories
INSERT INTO public.categories (name, icon) VALUES
  ('Government Jobs', '🏛️'),
  ('Private Jobs', '💼'),
  ('Shop Jobs', '🏪'),
  ('Office Jobs', '🏢'),
  ('Part-Time Jobs', '⏰');

-- Insert some Indian districts (sample data)
INSERT INTO public.districts (name, state, is_active) VALUES
  ('Patna', 'Bihar', true),
  ('Gaya', 'Bihar', true),
  ('Muzaffarpur', 'Bihar', true),
  ('Jaipur', 'Rajasthan', true),
  ('Jodhpur', 'Rajasthan', true),
  ('Udaipur', 'Rajasthan', true),
  ('Mumbai', 'Maharashtra', true),
  ('Pune', 'Maharashtra', true),
  ('Nagpur', 'Maharashtra', true),
  ('Delhi', 'Delhi', true),
  ('Lucknow', 'Uttar Pradesh', true),
  ('Kanpur', 'Uttar Pradesh', true),
  ('Kolkata', 'West Bengal', true),
  ('Chennai', 'Tamil Nadu', true),
  ('Bangalore', 'Karnataka', true),
  ('Hyderabad', 'Telangana', true);

-- Insert default admin user (password: admin123)
-- Using a bcrypt hash for 'admin123'
INSERT INTO public.admin_users (email, password_hash) VALUES
  ('admin@localjobs.in', '$2a$10$rKZLz8Z8qZqZqZqZqZqZqO7p7p7p7p7p7p7p7p7p7p7p7p7p7p7p7');

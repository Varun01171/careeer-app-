/*
  # Jobs and Companies Management

  1. New Tables
    - `companies`
      - `id` (uuid, primary key)
      - `name` (text, unique)
      - `description` (text)
      - `website` (text)
      - `logo_url` (text)
      - `industry` (text)
      - `size` (text)
      - `founded_year` (integer)
      - `location` (text)
      - `created_at` (timestamp)

    - `jobs`
      - `id` (uuid, primary key)
      - `company_id` (uuid, references companies)
      - `title` (text)
      - `description` (text)
      - `requirements` (text)
      - `responsibilities` (text)
      - `benefits` (text)
      - `job_type` (text) - Full-time, Part-time, Internship
      - `work_mode` (text) - Remote, On-site, Hybrid
      - `experience_level` (text)
      - `location` (text)
      - `salary_min` (integer)
      - `salary_max` (integer)
      - `currency` (text)
      - `skills_required` (text array)
      - `application_deadline` (date)
      - `status` (text) - Active, Closed, Draft
      - `created_by` (uuid, references profiles)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on all tables
    - Public read access for active jobs
    - Admin write access for job management
*/

-- Create companies table
CREATE TABLE IF NOT EXISTS companies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  description text,
  website text,
  logo_url text,
  industry text,
  size text CHECK (size IN ('1-10', '11-50', '51-200', '201-500', '501-1000', '1000+')),
  founded_year integer,
  location text,
  created_at timestamptz DEFAULT now()
);

-- Create jobs table
CREATE TABLE IF NOT EXISTS jobs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid REFERENCES companies(id) ON DELETE CASCADE NOT NULL,
  title text NOT NULL,
  description text NOT NULL,
  requirements text,
  responsibilities text,
  benefits text,
  job_type text DEFAULT 'Full-time' CHECK (job_type IN ('Full-time', 'Part-time', 'Internship', 'Contract', 'Freelance')),
  work_mode text DEFAULT 'On-site' CHECK (work_mode IN ('Remote', 'On-site', 'Hybrid')),
  experience_level text DEFAULT 'Fresher' CHECK (experience_level IN ('Fresher', '0-1 years', '1-2 years', '2-3 years', '3+ years')),
  location text NOT NULL,
  salary_min integer DEFAULT 0,
  salary_max integer DEFAULT 0,
  currency text DEFAULT 'INR',
  skills_required text[] DEFAULT ARRAY[]::text[],
  application_deadline date,
  status text DEFAULT 'Active' CHECK (status IN ('Active', 'Closed', 'Draft')),
  created_by uuid REFERENCES profiles(id) ON DELETE SET NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE jobs ENABLE ROW LEVEL SECURITY;

-- Companies policies
CREATE POLICY "Anyone can view companies"
  ON companies
  FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE POLICY "Admins can manage companies"
  ON companies
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND is_admin = true
    )
  );

-- Jobs policies
CREATE POLICY "Anyone can view active jobs"
  ON jobs
  FOR SELECT
  TO authenticated, anon
  USING (status = 'Active');

CREATE POLICY "Admins can view all jobs"
  ON jobs
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND is_admin = true
    )
  );

CREATE POLICY "Admins can manage jobs"
  ON jobs
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND is_admin = true
    )
  );

-- Add updated_at trigger for jobs
CREATE TRIGGER update_jobs_updated_at
  BEFORE UPDATE ON jobs
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_jobs_status ON jobs(status);
CREATE INDEX IF NOT EXISTS idx_jobs_job_type ON jobs(job_type);
CREATE INDEX IF NOT EXISTS idx_jobs_location ON jobs(location);
CREATE INDEX IF NOT EXISTS idx_jobs_created_at ON jobs(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_companies_name ON companies(name);
-- Complete Database Schema for Placemint Platform
-- This includes all tables for job postings, user management, courses, and related features

-- ============================================================================
-- UTILITY FUNCTIONS
-- ============================================================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Function to set admin status for specific email
CREATE OR REPLACE FUNCTION auto_set_admin()
RETURNS TRIGGER AS $$
BEGIN
  -- Set admin status for the specified email (case-insensitive)
  IF LOWER(NEW.email) = LOWER('Varunkushwaha2005617@gmail.com') THEN
    NEW.is_admin = true;
    RAISE NOTICE 'Setting admin status for email: %', NEW.email;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Function to manually set admin status
CREATE OR REPLACE FUNCTION set_admin_user(user_email text)
RETURNS void AS $$
BEGIN
  UPDATE profiles 
  SET is_admin = true 
  WHERE LOWER(email) = LOWER(user_email);
  
  IF FOUND THEN
    RAISE NOTICE 'Admin status set for email: %', user_email;
  ELSE
    RAISE NOTICE 'No profile found for email: %', user_email;
  END IF;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================================================
-- USER MANAGEMENT TABLES
-- ============================================================================

-- User profiles table (extends auth.users)
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name text NOT NULL,
  email text UNIQUE NOT NULL,
  avatar_url text,
  bio text,
  location text,
  experience_level text DEFAULT 'Fresher' CHECK (experience_level IN ('Fresher', '0-1 years', '1-2 years', '2-3 years', '3+ years')),
  education text,
  phone text,
  linkedin_url text,
  github_url text,
  portfolio_url text,
  resume_url text,
  is_admin boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- User skills table
CREATE TABLE IF NOT EXISTS user_skills (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  skill_name text NOT NULL,
  proficiency_level text DEFAULT 'Beginner' CHECK (proficiency_level IN ('Beginner', 'Intermediate', 'Advanced', 'Expert')),
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, skill_name)
);

-- User preferences table
CREATE TABLE IF NOT EXISTS user_preferences (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL UNIQUE,
  job_alerts boolean DEFAULT true,
  newsletter boolean DEFAULT true,
  community_updates boolean DEFAULT true,
  email_frequency text DEFAULT 'weekly' CHECK (email_frequency IN ('daily', 'weekly', 'monthly', 'never')),
  preferred_job_types text[] DEFAULT ARRAY['Full-time', 'Internship'],
  preferred_locations text[] DEFAULT ARRAY[]::text[],
  salary_range_min integer DEFAULT 0,
  salary_range_max integer DEFAULT 10000000,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- ============================================================================
-- COMPANY AND JOB MANAGEMENT TABLES
-- ============================================================================

-- Companies table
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

-- Jobs table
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

-- Job applications table
CREATE TABLE IF NOT EXISTS job_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  job_id uuid REFERENCES jobs(id) ON DELETE CASCADE NOT NULL,
  status text DEFAULT 'Applied' CHECK (status IN ('Applied', 'Under Review', 'Interview Scheduled', 'Interview Completed', 'Offer Received', 'Accepted', 'Rejected', 'Withdrawn')),
  applied_at timestamptz DEFAULT now(),
  cover_letter text,
  resume_url text,
  notes text,
  interview_date timestamptz,
  feedback text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(user_id, job_id)
);

-- Saved jobs table
CREATE TABLE IF NOT EXISTS saved_jobs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  job_id uuid REFERENCES jobs(id) ON DELETE CASCADE NOT NULL,
  saved_at timestamptz DEFAULT now(),
  UNIQUE(user_id, job_id)
);

-- Job views table for analytics
CREATE TABLE IF NOT EXISTS job_views (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE SET NULL,
  job_id uuid REFERENCES jobs(id) ON DELETE CASCADE NOT NULL,
  viewed_at timestamptz DEFAULT now(),
  ip_address text,
  user_agent text
);

-- ============================================================================
-- LEARNING AND COURSE MANAGEMENT TABLES
-- ============================================================================

-- Courses table
CREATE TABLE IF NOT EXISTS courses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  instructor text NOT NULL,
  category text NOT NULL,
  level text DEFAULT 'Beginner' CHECK (level IN ('Beginner', 'Intermediate', 'Advanced')),
  duration_hours integer DEFAULT 0,
  price integer DEFAULT 0,
  thumbnail_url text,
  content_url text,
  skills_covered text[] DEFAULT ARRAY[]::text[],
  status text DEFAULT 'Published' CHECK (status IN ('Draft', 'Published', 'Archived')),
  created_by uuid REFERENCES profiles(id) ON DELETE SET NULL,
  created_at timestamptz DEFAULT now()
);

-- Course enrollments table
CREATE TABLE IF NOT EXISTS course_enrollments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  course_id uuid REFERENCES courses(id) ON DELETE CASCADE NOT NULL,
  enrolled_at timestamptz DEFAULT now(),
  completed_at timestamptz,
  progress_percentage integer DEFAULT 0 CHECK (progress_percentage >= 0 AND progress_percentage <= 100),
  last_accessed timestamptz DEFAULT now(),
  UNIQUE(user_id, course_id)
);

-- DSA problems table
CREATE TABLE IF NOT EXISTS dsa_problems (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  difficulty text DEFAULT 'Easy' CHECK (difficulty IN ('Easy', 'Medium', 'Hard')),
  category text NOT NULL,
  tags text[] DEFAULT ARRAY[]::text[],
  solution_url text,
  acceptance_rate decimal(5,2) DEFAULT 0.0,
  created_at timestamptz DEFAULT now()
);

-- DSA submissions table
CREATE TABLE IF NOT EXISTS dsa_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  problem_id uuid REFERENCES dsa_problems(id) ON DELETE CASCADE NOT NULL,
  status text DEFAULT 'Attempted' CHECK (status IN ('Attempted', 'Solved', 'Partially Solved')),
  submitted_at timestamptz DEFAULT now(),
  time_taken_minutes integer DEFAULT 0,
  UNIQUE(user_id, problem_id)
);

-- Learning paths table
CREATE TABLE IF NOT EXISTS learning_paths (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  category text NOT NULL,
  difficulty text DEFAULT 'Beginner' CHECK (difficulty IN ('Beginner', 'Intermediate', 'Advanced')),
  estimated_duration text,
  skills text[] DEFAULT ARRAY[]::text[],
  roadmap_data jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now()
);

-- User learning progress table
CREATE TABLE IF NOT EXISTS user_learning_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  learning_path_id uuid REFERENCES learning_paths(id) ON DELETE CASCADE NOT NULL,
  started_at timestamptz DEFAULT now(),
  completed_at timestamptz,
  progress_percentage integer DEFAULT 0 CHECK (progress_percentage >= 0 AND progress_percentage <= 100),
  current_step integer DEFAULT 0,
  UNIQUE(user_id, learning_path_id)
);

-- ============================================================================
-- COMMUNITY AND SOCIAL FEATURES TABLES
-- ============================================================================

-- Community posts table
CREATE TABLE IF NOT EXISTS community_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  title text NOT NULL,
  content text NOT NULL,
  category text DEFAULT 'General' CHECK (category IN ('General', 'Job Search', 'Interview Tips', 'Career Advice', 'Technical', 'Success Stories')),
  tags text[] DEFAULT ARRAY[]::text[],
  upvotes integer DEFAULT 0,
  downvotes integer DEFAULT 0,
  is_pinned boolean DEFAULT false,
  is_archived boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Post votes table
CREATE TABLE IF NOT EXISTS post_votes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  post_id uuid REFERENCES community_posts(id) ON DELETE CASCADE NOT NULL,
  vote_type text CHECK (vote_type IN ('upvote', 'downvote')),
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, post_id)
);

-- Post comments table
CREATE TABLE IF NOT EXISTS post_comments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  post_id uuid REFERENCES community_posts(id) ON DELETE CASCADE NOT NULL,
  content text NOT NULL,
  parent_comment_id uuid REFERENCES post_comments(id) ON DELETE CASCADE,
  is_deleted boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- User achievements table
CREATE TABLE IF NOT EXISTS user_achievements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  achievement_type text NOT NULL CHECK (achievement_type IN (
    'first_job_application', 'first_course_completion', 'dsa_streak_7', 'dsa_streak_30',
    'profile_complete', 'first_interview', 'job_offer_received', 'community_contributor'
  )),
  achievement_data jsonb DEFAULT '{}',
  earned_at timestamptz DEFAULT now()
);

-- ============================================================================
-- ANALYTICS AND TRACKING TABLES
-- ============================================================================

-- Platform analytics table
CREATE TABLE IF NOT EXISTS platform_analytics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  metric_name text NOT NULL,
  metric_value integer NOT NULL DEFAULT 0,
  metric_date date DEFAULT CURRENT_DATE,
  additional_data jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  UNIQUE(metric_name, metric_date)
);

-- User activity logs table
CREATE TABLE IF NOT EXISTS user_activity_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  activity_type text NOT NULL,
  activity_data jsonb DEFAULT '{}',
  ip_address text,
  user_agent text,
  created_at timestamptz DEFAULT now()
);

-- ============================================================================
-- ROW LEVEL SECURITY (RLS) SETUP
-- ============================================================================

-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_preferences ENABLE ROW LEVEL SECURITY;
ALTER TABLE companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE job_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE job_views ENABLE ROW LEVEL SECURITY;
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE course_enrollments ENABLE ROW LEVEL SECURITY;
ALTER TABLE dsa_problems ENABLE ROW LEVEL SECURITY;
ALTER TABLE dsa_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE learning_paths ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_learning_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE community_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE post_votes ENABLE ROW LEVEL SECURITY;
ALTER TABLE post_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE platform_analytics ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_activity_logs ENABLE ROW LEVEL SECURITY;

-- ============================================================================
-- RLS POLICIES
-- ============================================================================

-- Profiles policies
CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE TO authenticated
  USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

-- User skills policies
CREATE POLICY "Users can manage own skills"
  ON user_skills FOR ALL TO authenticated
  USING (user_id = auth.uid());

-- User preferences policies
CREATE POLICY "Users can manage own preferences"
  ON user_preferences FOR ALL TO authenticated
  USING (user_id = auth.uid());

-- Companies policies
CREATE POLICY "Anyone can view companies"
  ON companies FOR SELECT TO authenticated, anon
  USING (true);

-- Jobs policies
CREATE POLICY "Anyone can view active jobs"
  ON jobs FOR SELECT TO authenticated, anon
  USING (status = 'Active');

-- Job applications policies
CREATE POLICY "Users can view own applications"
  ON job_applications FOR SELECT TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can create own applications"
  ON job_applications FOR INSERT TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can update own applications"
  ON job_applications FOR UPDATE TO authenticated
  USING (user_id = auth.uid());

-- Saved jobs policies
CREATE POLICY "Users can manage own saved jobs"
  ON saved_jobs FOR ALL TO authenticated
  USING (user_id = auth.uid());

-- Job views policies
CREATE POLICY "Anyone can create job views"
  ON job_views FOR INSERT TO authenticated, anon
  WITH CHECK (true);

CREATE POLICY "Users can view own job views"
  ON job_views FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR user_id IS NULL);

-- Courses policies
CREATE POLICY "Anyone can view published courses"
  ON courses FOR SELECT TO authenticated, anon
  USING (status = 'Published');

-- Course enrollments policies
CREATE POLICY "Users can manage own enrollments"
  ON course_enrollments FOR ALL TO authenticated
  USING (user_id = auth.uid());

-- DSA problems policies
CREATE POLICY "Anyone can view DSA problems"
  ON dsa_problems FOR SELECT TO authenticated, anon
  USING (true);

-- DSA submissions policies
CREATE POLICY "Users can manage own submissions"
  ON dsa_submissions FOR ALL TO authenticated
  USING (user_id = auth.uid());

-- Learning paths policies
CREATE POLICY "Anyone can view learning paths"
  ON learning_paths FOR SELECT TO authenticated, anon
  USING (true);

-- User learning progress policies
CREATE POLICY "Users can manage own learning progress"
  ON user_learning_progress FOR ALL TO authenticated
  USING (user_id = auth.uid());

-- Community posts policies
CREATE POLICY "Anyone can view non-archived posts"
  ON community_posts FOR SELECT TO authenticated, anon
  USING (is_archived = false);

CREATE POLICY "Users can create posts"
  ON community_posts FOR INSERT TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can update own posts"
  ON community_posts FOR UPDATE TO authenticated
  USING (user_id = auth.uid());

-- Post votes policies
CREATE POLICY "Users can manage own votes"
  ON post_votes FOR ALL TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Anyone can view votes"
  ON post_votes FOR SELECT TO authenticated, anon
  USING (true);

-- Post comments policies
CREATE POLICY "Anyone can view non-deleted comments"
  ON post_comments FOR SELECT TO authenticated, anon
  USING (is_deleted = false);

CREATE POLICY "Users can create comments"
  ON post_comments FOR INSERT TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can update own comments"
  ON post_comments FOR UPDATE TO authenticated
  USING (user_id = auth.uid());

-- User achievements policies
CREATE POLICY "Users can view own achievements"
  ON user_achievements FOR SELECT TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "System can create achievements"
  ON user_achievements FOR INSERT TO authenticated
  WITH CHECK (true);

-- User activity logs policies
CREATE POLICY "Users can view own activity"
  ON user_activity_logs FOR SELECT TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "System can log activity"
  ON user_activity_logs FOR INSERT TO authenticated, anon
  WITH CHECK (true);

-- ============================================================================
-- TRIGGERS
-- ============================================================================

-- Updated_at triggers
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_preferences_updated_at
  BEFORE UPDATE ON user_preferences
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_jobs_updated_at
  BEFORE UPDATE ON jobs
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_job_applications_updated_at
  BEFORE UPDATE ON job_applications
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_community_posts_updated_at
  BEFORE UPDATE ON community_posts
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_post_comments_updated_at
  BEFORE UPDATE ON post_comments
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Admin auto-assignment trigger
CREATE TRIGGER set_admin_on_profile_insert
  BEFORE INSERT ON profiles
  FOR EACH ROW EXECUTE FUNCTION auto_set_admin();

-- ============================================================================
-- INDEXES FOR PERFORMANCE
-- ============================================================================

-- Jobs indexes
CREATE INDEX IF NOT EXISTS idx_jobs_status ON jobs(status);
CREATE INDEX IF NOT EXISTS idx_jobs_job_type ON jobs(job_type);
CREATE INDEX IF NOT EXISTS idx_jobs_location ON jobs(location);
CREATE INDEX IF NOT EXISTS idx_jobs_created_at ON jobs(created_at DESC);

-- Companies indexes
CREATE INDEX IF NOT EXISTS idx_companies_name ON companies(name);

-- Job applications indexes
CREATE INDEX IF NOT EXISTS idx_job_applications_user_id ON job_applications(user_id);
CREATE INDEX IF NOT EXISTS idx_job_applications_job_id ON job_applications(job_id);
CREATE INDEX IF NOT EXISTS idx_job_applications_status ON job_applications(status);

-- Saved jobs indexes
CREATE INDEX IF NOT EXISTS idx_saved_jobs_user_id ON saved_jobs(user_id);

-- Job views indexes
CREATE INDEX IF NOT EXISTS idx_job_views_job_id ON job_views(job_id);
CREATE INDEX IF NOT EXISTS idx_job_views_viewed_at ON job_views(viewed_at DESC);

-- Courses indexes
CREATE INDEX IF NOT EXISTS idx_courses_category ON courses(category);
CREATE INDEX IF NOT EXISTS idx_courses_level ON courses(level);

-- Course enrollments indexes
CREATE INDEX IF NOT EXISTS idx_course_enrollments_user_id ON course_enrollments(user_id);

-- DSA problems indexes
CREATE INDEX IF NOT EXISTS idx_dsa_problems_difficulty ON dsa_problems(difficulty);
CREATE INDEX IF NOT EXISTS idx_dsa_problems_category ON dsa_problems(category);

-- DSA submissions indexes
CREATE INDEX IF NOT EXISTS idx_dsa_submissions_user_id ON dsa_submissions(user_id);

-- Learning paths indexes
CREATE INDEX IF NOT EXISTS idx_learning_paths_category ON learning_paths(category);

-- User learning progress indexes
CREATE INDEX IF NOT EXISTS idx_user_learning_progress_user_id ON user_learning_progress(user_id);

-- Community posts indexes
CREATE INDEX IF NOT EXISTS idx_community_posts_category ON community_posts(category);
CREATE INDEX IF NOT EXISTS idx_community_posts_created_at ON community_posts(created_at DESC);

-- Post votes indexes
CREATE INDEX IF NOT EXISTS idx_post_votes_post_id ON post_votes(post_id);

-- Post comments indexes
CREATE INDEX IF NOT EXISTS idx_post_comments_post_id ON post_comments(post_id);

-- User achievements indexes
CREATE INDEX IF NOT EXISTS idx_user_achievements_user_id ON user_achievements(user_id);

-- Platform analytics indexes
CREATE INDEX IF NOT EXISTS idx_platform_analytics_date ON platform_analytics(metric_date DESC);

-- User activity logs indexes
CREATE INDEX IF NOT EXISTS idx_user_activity_logs_user_id ON user_activity_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_user_activity_logs_created_at ON user_activity_logs(created_at DESC);

-- ============================================================================
-- SAMPLE DATA INSERTION
-- ============================================================================

-- Insert sample companies
INSERT INTO companies (name, description, website, industry, size, location) VALUES
('TechCorp Solutions', 'Leading technology solutions provider', 'https://techcorp.com', 'Technology', '201-500', 'Bangalore'),
('DataFlow Analytics', 'Data science and analytics company', 'https://dataflow.com', 'Data Science', '51-200', 'Mumbai'),
('InnovateLabs', 'Innovation and product development', 'https://innovatelabs.com', 'Technology', '11-50', 'Hyderabad'),
('CloudTech Systems', 'Cloud infrastructure and services', 'https://cloudtech.com', 'Technology', '501-1000', 'Pune'),
('StartupHub', 'Early-stage startup incubator', 'https://startuphub.com', 'Technology', '1-10', 'Delhi')
ON CONFLICT (name) DO NOTHING;

-- Insert sample DSA problems
INSERT INTO dsa_problems (title, description, difficulty, category, tags, acceptance_rate) VALUES
('Two Sum', 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.', 'Easy', 'Array', ARRAY['Array', 'Hash Table'], 47.8),
('Add Two Numbers', 'You are given two non-empty linked lists representing two non-negative integers.', 'Medium', 'Linked List', ARRAY['Linked List', 'Math'], 32.4),
('Longest Substring Without Repeating Characters', 'Given a string s, find the length of the longest substring without repeating characters.', 'Medium', 'String', ARRAY['Hash Table', 'String', 'Sliding Window'], 31.2),
('Median of Two Sorted Arrays', 'Given two sorted arrays nums1 and nums2 of size m and n respectively, return the median of the merged array.', 'Hard', 'Array', ARRAY['Array', 'Binary Search', 'Divide and Conquer'], 28.7),
('Valid Parentheses', 'Given a string s containing just the characters (, ), {, }, [ and ], determine if the input string is valid.', 'Easy', 'String', ARRAY['String', 'Stack'], 38.2)
ON CONFLICT DO NOTHING;

-- Insert sample learning paths
INSERT INTO learning_paths (title, description, category, difficulty, estimated_duration, skills, roadmap_data) VALUES
('Full Stack Web Development', 'Complete roadmap to become a full stack web developer', 'Web Development', 'Intermediate', '6-8 months', ARRAY['HTML', 'CSS', 'JavaScript', 'React', 'Node.js'], '{"steps": [{"title": "HTML & CSS Basics", "duration": "2 weeks"}, {"title": "JavaScript Fundamentals", "duration": "4 weeks"}, {"title": "React Development", "duration": "6 weeks"}, {"title": "Backend with Node.js", "duration": "6 weeks"}, {"title": "Database Integration", "duration": "4 weeks"}, {"title": "Deployment & DevOps", "duration": "2 weeks"}]}'),
('Data Science with Python', 'Learn data science from basics to advanced machine learning', 'Data Science', 'Advanced', '8-10 months', ARRAY['Python', 'Statistics', 'Machine Learning', 'Data Visualization'], '{"steps": [{"title": "Python Programming", "duration": "4 weeks"}, {"title": "Statistics & Probability", "duration": "6 weeks"}, {"title": "Data Analysis with Pandas", "duration": "4 weeks"}, {"title": "Data Visualization", "duration": "3 weeks"}, {"title": "Machine Learning", "duration": "8 weeks"}, {"title": "Deep Learning", "duration": "6 weeks"}]}'),
('Mobile App Development', 'Build cross-platform mobile apps with React Native', 'Mobile Development', 'Intermediate', '5-7 months', ARRAY['React Native', 'JavaScript', 'Mobile UI/UX'], '{"steps": [{"title": "React Fundamentals", "duration": "3 weeks"}, {"title": "React Native Basics", "duration": "4 weeks"}, {"title": "Navigation & State Management", "duration": "3 weeks"}, {"title": "Native Features", "duration": "4 weeks"}, {"title": "App Store Deployment", "duration": "2 weeks"}]}')
ON CONFLICT DO NOTHING;

-- Insert sample courses
INSERT INTO courses (title, description, instructor, category, level, duration_hours, price, skills_covered, status) VALUES
('React Fundamentals', 'Learn the basics of React development', 'John Doe', 'Frontend', 'Beginner', 20, 0, ARRAY['React', 'JavaScript', 'JSX'], 'Published'),
('Python for Data Science', 'Complete Python course for data science', 'Jane Smith', 'Data Science', 'Intermediate', 40, 2999, ARRAY['Python', 'Pandas', 'NumPy'], 'Published'),
('Node.js Backend Development', 'Build scalable backend applications', 'Mike Johnson', 'Backend', 'Intermediate', 30, 1999, ARRAY['Node.js', 'Express', 'MongoDB'], 'Published'),
('UI/UX Design Principles', 'Learn modern design principles', 'Sarah Wilson', 'Design', 'Beginner', 15, 1499, ARRAY['Figma', 'Design Thinking', 'Prototyping'], 'Published')
ON CONFLICT DO NOTHING;

-- Insert initial platform analytics
INSERT INTO platform_analytics (metric_name, metric_value, additional_data) VALUES
('total_users', 0, '{}'),
('total_jobs', 0, '{}'),
('total_applications', 0, '{}'),
('total_courses', 4, '{}'),
('total_dsa_problems', 5, '{}')
ON CONFLICT (metric_name, metric_date) DO NOTHING;

-- Set admin status for the specified email if profile already exists
SELECT set_admin_user('Varunkushwaha2005617@gmail.com');
/*
  # Learning and Progress Tracking System

  1. New Tables
    - `courses`
      - `id` (uuid, primary key)
      - `title` (text)
      - `description` (text)
      - `instructor` (text)
      - `category` (text)
      - `level` (text)
      - `duration_hours` (integer)
      - `price` (integer)
      - `thumbnail_url` (text)
      - `content_url` (text)
      - `skills_covered` (text array)
      - `status` (text)
      - `created_by` (uuid, references profiles)
      - `created_at` (timestamp)

    - `course_enrollments`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references profiles)
      - `course_id` (uuid, references courses)
      - `enrolled_at` (timestamp)
      - `completed_at` (timestamp)
      - `progress_percentage` (integer)
      - `last_accessed` (timestamp)

    - `dsa_problems`
      - `id` (uuid, primary key)
      - `title` (text)
      - `description` (text)
      - `difficulty` (text)
      - `category` (text)
      - `tags` (text array)
      - `solution_url` (text)
      - `created_at` (timestamp)

    - `dsa_submissions`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references profiles)
      - `problem_id` (uuid, references dsa_problems)
      - `status` (text)
      - `submitted_at` (timestamp)
      - `time_taken_minutes` (integer)

    - `learning_paths`
      - `id` (uuid, primary key)
      - `title` (text)
      - `description` (text)
      - `category` (text)
      - `difficulty` (text)
      - `estimated_duration` (text)
      - `skills` (text array)
      - `roadmap_data` (jsonb)
      - `created_at` (timestamp)

    - `user_learning_progress`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references profiles)
      - `learning_path_id` (uuid, references learning_paths)
      - `started_at` (timestamp)
      - `completed_at` (timestamp)
      - `progress_percentage` (integer)
      - `current_step` (integer)

  2. Security
    - Enable RLS on all tables
    - Public read access for courses and problems
    - User-specific access for enrollments and progress
*/

-- Create courses table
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

-- Create course_enrollments table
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

-- Create dsa_problems table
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

-- Create dsa_submissions table
CREATE TABLE IF NOT EXISTS dsa_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  problem_id uuid REFERENCES dsa_problems(id) ON DELETE CASCADE NOT NULL,
  status text DEFAULT 'Attempted' CHECK (status IN ('Attempted', 'Solved', 'Partially Solved')),
  submitted_at timestamptz DEFAULT now(),
  time_taken_minutes integer DEFAULT 0,
  UNIQUE(user_id, problem_id)
);

-- Create learning_paths table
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

-- Create user_learning_progress table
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

-- Enable Row Level Security
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE course_enrollments ENABLE ROW LEVEL SECURITY;
ALTER TABLE dsa_problems ENABLE ROW LEVEL SECURITY;
ALTER TABLE dsa_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE learning_paths ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_learning_progress ENABLE ROW LEVEL SECURITY;

-- Courses policies
CREATE POLICY "Anyone can view published courses"
  ON courses
  FOR SELECT
  TO authenticated, anon
  USING (status = 'Published');

CREATE POLICY "Admins can manage courses"
  ON courses
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND is_admin = true
    )
  );

-- Course enrollments policies
CREATE POLICY "Users can manage own enrollments"
  ON course_enrollments
  FOR ALL
  TO authenticated
  USING (user_id = auth.uid());

-- DSA problems policies
CREATE POLICY "Anyone can view DSA problems"
  ON dsa_problems
  FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE POLICY "Admins can manage DSA problems"
  ON dsa_problems
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND is_admin = true
    )
  );

-- DSA submissions policies
CREATE POLICY "Users can manage own submissions"
  ON dsa_submissions
  FOR ALL
  TO authenticated
  USING (user_id = auth.uid());

-- Learning paths policies
CREATE POLICY "Anyone can view learning paths"
  ON learning_paths
  FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE POLICY "Admins can manage learning paths"
  ON learning_paths
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND is_admin = true
    )
  );

-- User learning progress policies
CREATE POLICY "Users can manage own learning progress"
  ON user_learning_progress
  FOR ALL
  TO authenticated
  USING (user_id = auth.uid());

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_courses_category ON courses(category);
CREATE INDEX IF NOT EXISTS idx_courses_level ON courses(level);
CREATE INDEX IF NOT EXISTS idx_course_enrollments_user_id ON course_enrollments(user_id);
CREATE INDEX IF NOT EXISTS idx_dsa_problems_difficulty ON dsa_problems(difficulty);
CREATE INDEX IF NOT EXISTS idx_dsa_problems_category ON dsa_problems(category);
CREATE INDEX IF NOT EXISTS idx_dsa_submissions_user_id ON dsa_submissions(user_id);
CREATE INDEX IF NOT EXISTS idx_learning_paths_category ON learning_paths(category);
CREATE INDEX IF NOT EXISTS idx_user_learning_progress_user_id ON user_learning_progress(user_id);
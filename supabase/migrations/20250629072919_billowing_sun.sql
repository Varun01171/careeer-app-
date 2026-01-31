/*
  # Production Setup with Admin Configuration

  1. Clear existing data for production deployment
  2. Insert sample data for companies, DSA problems, learning paths, and courses
  3. Set up admin user auto-assignment for specific email
  4. Initialize platform analytics

  ## Admin Configuration
  - Email: Varunkushwaha2005617@gmail.com
  - This email will automatically get admin privileges when registering
*/

-- First, let's create a function to safely set admin status
CREATE OR REPLACE FUNCTION set_admin_user(user_email text)
RETURNS void AS $$
BEGIN
  UPDATE profiles 
  SET is_admin = true 
  WHERE email = user_email;
  
  -- If no profile exists, we'll handle it in the application
  IF NOT FOUND THEN
    RAISE NOTICE 'No profile found for email: %', user_email;
  END IF;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Clear existing data for production deployment
DELETE FROM post_votes;
DELETE FROM post_comments;
DELETE FROM community_posts;
DELETE FROM job_applications;
DELETE FROM saved_jobs;
DELETE FROM job_views;
DELETE FROM jobs;
DELETE FROM companies;
DELETE FROM dsa_submissions;
DELETE FROM course_enrollments;
DELETE FROM user_learning_progress;
DELETE FROM user_achievements;
DELETE FROM platform_analytics;
DELETE FROM user_activity_logs;

-- Reset sequences if they exist
DO $$
BEGIN
  -- Reset any sequences that might exist
  IF EXISTS (SELECT 1 FROM pg_class WHERE relname = 'companies_id_seq') THEN
    ALTER SEQUENCE companies_id_seq RESTART WITH 1;
  END IF;
END $$;

-- Insert some sample companies for production
INSERT INTO companies (name, description, website, industry, size, location) VALUES
('TechCorp Solutions', 'Leading technology solutions provider', 'https://techcorp.com', 'Technology', '201-500', 'Bangalore'),
('DataFlow Analytics', 'Data science and analytics company', 'https://dataflow.com', 'Data Science', '51-200', 'Mumbai'),
('InnovateLabs', 'Innovation and product development', 'https://innovatelabs.com', 'Technology', '11-50', 'Hyderabad'),
('CloudTech Systems', 'Cloud infrastructure and services', 'https://cloudtech.com', 'Technology', '501-1000', 'Pune'),
('StartupHub', 'Early-stage startup incubator', 'https://startuphub.com', 'Technology', '1-10', 'Delhi');

-- Insert some sample DSA problems
INSERT INTO dsa_problems (title, description, difficulty, category, tags, acceptance_rate) VALUES
('Two Sum', 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.', 'Easy', 'Array', ARRAY['Array', 'Hash Table'], 47.8),
('Add Two Numbers', 'You are given two non-empty linked lists representing two non-negative integers.', 'Medium', 'Linked List', ARRAY['Linked List', 'Math'], 32.4),
('Longest Substring Without Repeating Characters', 'Given a string s, find the length of the longest substring without repeating characters.', 'Medium', 'String', ARRAY['Hash Table', 'String', 'Sliding Window'], 31.2),
('Median of Two Sorted Arrays', 'Given two sorted arrays nums1 and nums2 of size m and n respectively, return the median of the merged array.', 'Hard', 'Array', ARRAY['Array', 'Binary Search', 'Divide and Conquer'], 28.7),
('Valid Parentheses', 'Given a string s containing just the characters (, ), {, }, [ and ], determine if the input string is valid.', 'Easy', 'String', ARRAY['String', 'Stack'], 38.2);

-- Insert sample learning paths
INSERT INTO learning_paths (title, description, category, difficulty, estimated_duration, skills, roadmap_data) VALUES
('Full Stack Web Development', 'Complete roadmap to become a full stack web developer', 'Web Development', 'Intermediate', '6-8 months', ARRAY['HTML', 'CSS', 'JavaScript', 'React', 'Node.js'], '{"steps": [{"title": "HTML & CSS Basics", "duration": "2 weeks"}, {"title": "JavaScript Fundamentals", "duration": "4 weeks"}, {"title": "React Development", "duration": "6 weeks"}, {"title": "Backend with Node.js", "duration": "6 weeks"}, {"title": "Database Integration", "duration": "4 weeks"}, {"title": "Deployment & DevOps", "duration": "2 weeks"}]}'),
('Data Science with Python', 'Learn data science from basics to advanced machine learning', 'Data Science', 'Advanced', '8-10 months', ARRAY['Python', 'Statistics', 'Machine Learning', 'Data Visualization'], '{"steps": [{"title": "Python Programming", "duration": "4 weeks"}, {"title": "Statistics & Probability", "duration": "6 weeks"}, {"title": "Data Analysis with Pandas", "duration": "4 weeks"}, {"title": "Data Visualization", "duration": "3 weeks"}, {"title": "Machine Learning", "duration": "8 weeks"}, {"title": "Deep Learning", "duration": "6 weeks"}]}'),
('Mobile App Development', 'Build cross-platform mobile apps with React Native', 'Mobile Development', 'Intermediate', '5-7 months', ARRAY['React Native', 'JavaScript', 'Mobile UI/UX'], '{"steps": [{"title": "React Fundamentals", "duration": "3 weeks"}, {"title": "React Native Basics", "duration": "4 weeks"}, {"title": "Navigation & State Management", "duration": "3 weeks"}, {"title": "Native Features", "duration": "4 weeks"}, {"title": "App Store Deployment", "duration": "2 weeks"}]}');

-- Insert sample courses
INSERT INTO courses (title, description, instructor, category, level, duration_hours, price, skills_covered, status) VALUES
('React Fundamentals', 'Learn the basics of React development', 'John Doe', 'Frontend', 'Beginner', 20, 0, ARRAY['React', 'JavaScript', 'JSX'], 'Published'),
('Python for Data Science', 'Complete Python course for data science', 'Jane Smith', 'Data Science', 'Intermediate', 40, 2999, ARRAY['Python', 'Pandas', 'NumPy'], 'Published'),
('Node.js Backend Development', 'Build scalable backend applications', 'Mike Johnson', 'Backend', 'Intermediate', 30, 1999, ARRAY['Node.js', 'Express', 'MongoDB'], 'Published'),
('UI/UX Design Principles', 'Learn modern design principles', 'Sarah Wilson', 'Design', 'Beginner', 15, 1499, ARRAY['Figma', 'Design Thinking', 'Prototyping'], 'Published');

-- Drop existing trigger if it exists and recreate the admin auto-assignment function
DROP TRIGGER IF EXISTS set_admin_on_profile_insert ON profiles;

-- Create a trigger to automatically set admin status for specific email
CREATE OR REPLACE FUNCTION auto_set_admin()
RETURNS TRIGGER AS $$
BEGIN
  -- Set admin status for Varunkushwaha2005617@gmail.com
  IF NEW.email = 'Varunkushwaha2005617@gmail.com' THEN
    NEW.is_admin = true;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create the trigger
CREATE TRIGGER set_admin_on_profile_insert
  BEFORE INSERT ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION auto_set_admin();

-- Insert initial platform analytics
INSERT INTO platform_analytics (metric_name, metric_value, additional_data) VALUES
('total_users', 0, '{}'),
('total_jobs', 0, '{}'),
('total_applications', 0, '{}'),
('total_courses', 4, '{}'),
('total_dsa_problems', 5, '{}');
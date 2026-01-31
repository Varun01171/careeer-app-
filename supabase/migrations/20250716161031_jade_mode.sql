/*
  # Clear All User Data for Fresh Start

  1. Purpose
    - Clear all registered user profiles and related data
    - Keep sample data (companies, courses, DSA problems, learning paths)
    - Reset for fresh user registration testing

  2. What gets cleared
    - All user profiles and authentication data
    - User skills, preferences, and achievements
    - Job applications and saved jobs
    - Course enrollments and learning progress
    - Community posts, votes, and comments
    - User activity logs

  3. What gets preserved
    - Companies
    - Jobs posted by system
    - Courses
    - DSA problems
    - Learning paths
    - Platform analytics structure
*/

-- Clear all user-related data while preserving system data
DELETE FROM post_votes;
DELETE FROM post_comments;
DELETE FROM community_posts;
DELETE FROM user_achievements;
DELETE FROM user_activity_logs;
DELETE FROM dsa_submissions;
DELETE FROM user_learning_progress;
DELETE FROM course_enrollments;
DELETE FROM job_applications;
DELETE FROM saved_jobs;
DELETE FROM job_views WHERE user_id IS NOT NULL;
DELETE FROM user_preferences;
DELETE FROM user_skills;

-- Clear all user profiles (this will cascade to auth.users via foreign key)
DELETE FROM profiles;

-- Reset platform analytics user counts
UPDATE platform_analytics 
SET metric_value = 0 
WHERE metric_name IN ('total_users', 'total_applications');

-- Ensure the admin trigger function is working correctly
CREATE OR REPLACE FUNCTION auto_set_admin()
RETURNS TRIGGER AS $$
BEGIN
  -- Set admin status for the specified email (case-insensitive)
  IF LOWER(NEW.email) = LOWER('varunkushwaha2005617@gmail.com') THEN
    NEW.is_admin = true;
    RAISE NOTICE 'Setting admin status for email: %', NEW.email;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Ensure the trigger exists
DROP TRIGGER IF EXISTS set_admin_on_profile_insert ON profiles;
CREATE TRIGGER set_admin_on_profile_insert
  BEFORE INSERT ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION auto_set_admin();

-- Verify RLS policies are working for new user registration
-- These policies should already exist from previous migrations
DO $$
BEGIN
  -- Check if basic profile policies exist, if not create them
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'profiles' 
    AND policyname = 'Enable insert for authenticated users'
  ) THEN
    CREATE POLICY "Enable insert for authenticated users"
      ON profiles
      FOR INSERT
      TO authenticated
      WITH CHECK (auth.uid() = id);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'profiles' 
    AND policyname = 'Enable select for users based on user_id'
  ) THEN
    CREATE POLICY "Enable select for users based on user_id"
      ON profiles
      FOR SELECT
      TO authenticated
      USING (auth.uid() = id);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'profiles' 
    AND policyname = 'Enable update for users based on user_id'
  ) THEN
    CREATE POLICY "Enable update for users based on user_id"
      ON profiles
      FOR UPDATE
      TO authenticated
      USING (auth.uid() = id)
      WITH CHECK (auth.uid() = id);
  END IF;
END $$;

-- Create a function to verify the system is ready for new user registration
CREATE OR REPLACE FUNCTION verify_registration_ready()
RETURNS TABLE(
  profiles_cleared boolean,
  admin_trigger_exists boolean,
  policies_exist boolean,
  ready_for_registration boolean
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    (SELECT COUNT(*) = 0 FROM profiles) as profiles_cleared,
    (SELECT EXISTS(
      SELECT 1 FROM pg_trigger 
      WHERE tgname = 'set_admin_on_profile_insert'
    )) as admin_trigger_exists,
    (SELECT COUNT(*) >= 3 FROM pg_policies WHERE tablename = 'profiles') as policies_exist,
    (SELECT 
      (SELECT COUNT(*) = 0 FROM profiles) AND
      (SELECT EXISTS(SELECT 1 FROM pg_trigger WHERE tgname = 'set_admin_on_profile_insert')) AND
      (SELECT COUNT(*) >= 3 FROM pg_policies WHERE tablename = 'profiles')
    ) as ready_for_registration;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Run verification
SELECT * FROM verify_registration_ready();

-- Log the cleanup completion
INSERT INTO platform_analytics (metric_name, metric_value, additional_data) 
VALUES ('data_cleanup_completed', 1, '{"timestamp": "' || now() || '", "action": "user_data_cleared"}')
ON CONFLICT (metric_name, metric_date) 
DO UPDATE SET 
  metric_value = EXCLUDED.metric_value,
  additional_data = EXCLUDED.additional_data;

-- Final confirmation message
DO $$
BEGIN
  RAISE NOTICE 'User data cleared successfully. System ready for fresh user registration.';
  RAISE NOTICE 'Admin email varunkushwaha2005617@gmail.com will automatically get admin privileges upon registration.';
END $$;
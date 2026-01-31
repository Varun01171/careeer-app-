/*
  # Clear All User Authentication and Profile Data

  1. Purpose
    - Clear all user authentication records from auth.users
    - Clear all profile data and related user information
    - Reset system for completely fresh user registration
    - Preserve all system data (companies, courses, etc.)

  2. What gets cleared
    - All authentication records (auth.users)
    - All user profiles and related data
    - All user-generated content and activity
    - All user preferences and settings

  3. What gets preserved
    - Companies and job postings
    - Courses and learning content
    - DSA problems and learning paths
    - System configuration and analytics structure
*/

-- Clear all user-related data first (foreign key dependencies)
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

-- Clear all user profiles
DELETE FROM profiles;

-- CRITICAL: Clear all authentication records
-- This removes users from Supabase Auth completely
DELETE FROM auth.users;

-- Clear any auth-related identity records
DELETE FROM auth.identities;

-- Clear any auth sessions
DELETE FROM auth.sessions;

-- Clear any auth refresh tokens
DELETE FROM auth.refresh_tokens;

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

-- Verify all user data is cleared
CREATE OR REPLACE FUNCTION verify_complete_user_reset()
RETURNS TABLE(
  auth_users_cleared boolean,
  profiles_cleared boolean,
  identities_cleared boolean,
  sessions_cleared boolean,
  refresh_tokens_cleared boolean,
  admin_trigger_exists boolean,
  ready_for_fresh_registration boolean
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    (SELECT COUNT(*) = 0 FROM auth.users) as auth_users_cleared,
    (SELECT COUNT(*) = 0 FROM profiles) as profiles_cleared,
    (SELECT COUNT(*) = 0 FROM auth.identities) as identities_cleared,
    (SELECT COUNT(*) = 0 FROM auth.sessions) as sessions_cleared,
    (SELECT COUNT(*) = 0 FROM auth.refresh_tokens) as refresh_tokens_cleared,
    (SELECT EXISTS(
      SELECT 1 FROM pg_trigger 
      WHERE tgname = 'set_admin_on_profile_insert'
    )) as admin_trigger_exists,
    (SELECT 
      (SELECT COUNT(*) = 0 FROM auth.users) AND
      (SELECT COUNT(*) = 0 FROM profiles) AND
      (SELECT EXISTS(SELECT 1 FROM pg_trigger WHERE tgname = 'set_admin_on_profile_insert'))
    ) as ready_for_fresh_registration;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Run verification
SELECT * FROM verify_complete_user_reset();

-- Log the complete reset
INSERT INTO platform_analytics (metric_name, metric_value, additional_data) 
VALUES ('complete_user_reset', 1, '{"timestamp": "' || now() || '", "action": "all_user_auth_data_cleared"}')
ON CONFLICT (metric_name, metric_date) 
DO UPDATE SET 
  metric_value = EXCLUDED.metric_value,
  additional_data = EXCLUDED.additional_data;

-- Final confirmation
DO $$
BEGIN
  RAISE NOTICE 'Complete user reset completed successfully.';
  RAISE NOTICE 'All authentication records and user data cleared.';
  RAISE NOTICE 'System ready for completely fresh user registration.';
  RAISE NOTICE 'Email varunkushwaha2005617@gmail.com will get admin privileges upon registration.';
END $$;
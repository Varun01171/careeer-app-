/*
  # Fix Admin Login Issue

  1. Update admin auto-assignment function
  2. Manually set admin status for the correct email
  3. Ensure proper admin access configuration
*/

-- Drop existing trigger to recreate it
DROP TRIGGER IF EXISTS set_admin_on_profile_insert ON profiles;

-- Update the admin auto-assignment function with the correct email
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

-- Recreate the trigger
CREATE TRIGGER set_admin_on_profile_insert
  BEFORE INSERT ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION auto_set_admin();

-- Function to manually set admin status for existing users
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

-- Set admin status for the specified email if profile already exists
SELECT set_admin_user('Varunkushwaha2005617@gmail.com');

-- Also check for any variations of the email
UPDATE profiles 
SET is_admin = true 
WHERE LOWER(email) IN (
  'varunkushwaha2005617@gmail.com',
  'Varunkushwaha2005617@gmail.com'
);
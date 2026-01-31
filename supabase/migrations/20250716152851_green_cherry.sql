/*
  # Fix Admin User Registration

  1. Ensure the admin trigger function works correctly
  2. Add a manual admin assignment for the specific email
  3. Fix any potential RLS policy conflicts
*/

-- Ensure the admin auto-assignment function is working correctly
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

-- Function to manually set admin status if needed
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

-- Try to set admin status if the profile already exists
SELECT set_admin_user('varunkushwaha2005617@gmail.com');

-- Ensure RLS policies allow profile creation
DROP POLICY IF EXISTS "Users can insert own profile" ON profiles;
CREATE POLICY "Users can insert own profile"
  ON profiles
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Ensure users can view their own profile after creation
DROP POLICY IF EXISTS "Users can view own profile" ON profiles;
CREATE POLICY "Users can view own profile"
  ON profiles
  FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

-- Ensure users can update their own profile
DROP POLICY IF EXISTS "Users can update own profile" ON profiles;
CREATE POLICY "Users can update own profile"
  ON profiles
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);
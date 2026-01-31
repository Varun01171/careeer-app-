/*
  # Fix Admin Email Configuration

  1. Update the auto_set_admin function to use the correct email
  2. Manually set admin status for the specified email if profile exists
  3. Ensure proper admin access
*/

-- Update the admin auto-assignment function with the correct email
CREATE OR REPLACE FUNCTION auto_set_admin()
RETURNS TRIGGER AS $$
BEGIN
  -- Set admin status for the specified email
  IF NEW.email = 'Varunkushwaha2005617@gmail.com' THEN
    NEW.is_admin = true;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Function to manually set admin status for existing users
CREATE OR REPLACE FUNCTION set_admin_user(user_email text)
RETURNS void AS $$
BEGIN
  UPDATE profiles 
  SET is_admin = true 
  WHERE email = user_email;
  
  IF NOT FOUND THEN
    RAISE NOTICE 'No profile found for email: %', user_email;
  ELSE
    RAISE NOTICE 'Admin status set for email: %', user_email;
  END IF;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Set admin status for the specified email if profile already exists
SELECT set_admin_user('Varunkushwaha2005617@gmail.com');
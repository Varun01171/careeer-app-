-- Update the admin auto-assignment function to use your email
CREATE OR REPLACE FUNCTION auto_set_admin()
RETURNS TRIGGER AS $$
BEGIN
  -- REPLACE 'your-email@example.com' WITH YOUR ACTUAL EMAIL ADDRESS
  IF NEW.email = 'your-email@example.com' THEN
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
  END IF;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Example usage (uncomment and replace with your email):
-- SELECT set_admin_user('your-email@example.com');
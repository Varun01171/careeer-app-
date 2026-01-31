/*
  # Fix infinite recursion in profiles RLS policies

  1. Problem
    - Current admin policies create infinite recursion by checking `profiles.is_admin` 
      while trying to access the `profiles` table itself
    - This causes a circular dependency that prevents any profile access

  2. Solution
    - Remove the problematic admin policies that cause recursion
    - Keep simple, non-recursive policies for basic profile access
    - Users can view and update their own profiles
    - Remove admin-specific policies to eliminate recursion

  3. Security
    - Users can only access their own profile data
    - No recursive policy checks
    - Clean, simple RLS implementation
*/

-- Drop all existing policies on profiles table to start fresh
DROP POLICY IF EXISTS "Admins can manage all profiles" ON profiles;
DROP POLICY IF EXISTS "Admins can view all profiles" ON profiles;
DROP POLICY IF EXISTS "Users can insert own profile" ON profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON profiles;
DROP POLICY IF EXISTS "Users can view own profile" ON profiles;

-- Create simple, non-recursive policies
CREATE POLICY "Users can view own profile"
  ON profiles
  FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Note: Admin functionality will need to be handled differently
-- if needed, perhaps through a separate admin interface or service role
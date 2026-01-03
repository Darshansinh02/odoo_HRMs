
-- Drop existing policies to avoid conflicts (clean slate)
DROP POLICY IF EXISTS "Users can insert own attendance" ON attendance;
DROP POLICY IF EXISTS "Users can view own attendance" ON attendance;
DROP POLICY IF EXISTS "Users can update own attendance" ON attendance;
DROP POLICY IF EXISTS "Enable insert for users based on user_id" ON attendance;
DROP POLICY IF EXISTS "Enable select for users based on user_id" ON attendance;
DROP POLICY IF EXISTS "Enable update for users based on user_id" ON attendance;

-- Enable RLS
ALTER TABLE attendance ENABLE ROW LEVEL SECURITY;

-- 1. Insert Policy
CREATE POLICY "Users can insert own attendance"
ON attendance FOR INSERT TO authenticated
WITH CHECK (auth.uid() = user_id);

-- 2. Select Policy
CREATE POLICY "Users can view own attendance"
ON attendance FOR SELECT TO authenticated
USING (auth.uid() = user_id);

-- 3. Update Policy (Check Out)
CREATE POLICY "Users can update own attendance"
ON attendance FOR UPDATE TO authenticated
USING (auth.uid() = user_id);

-- 4. Admin Policy (Optional check)
-- CREATE POLICY "Admins can view all" ON attendance FOR SELECT TO authenticated USING ( ... );

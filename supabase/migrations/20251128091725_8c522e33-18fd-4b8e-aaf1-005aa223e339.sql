
-- Add RLS policies for admin_users table
-- This table should only be accessible from backend/edge functions, not from client
-- Block all direct client access
CREATE POLICY "No direct access to admin_users"
  ON public.admin_users FOR ALL
  USING (false);

-- ==============================================================================
-- 0002_rls_and_storage.sql
-- Row Level Security policies + Storage buckets.
--
-- IMPORTANT: After creating your admin user in Supabase Auth (Authentication > Users),
-- copy your User UUID and run:
--   INSERT INTO public.admin_users (user_id) VALUES ('YOUR-AUTH-USER-UUID-HERE');
-- ==============================================================================

-- ------------------------------------------------------------------------------
-- 1. Admin check helper function
-- ------------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_users
    WHERE user_id = auth.uid()
  );
$$;

-- ------------------------------------------------------------------------------
-- 2. Enable RLS on all tables
-- ------------------------------------------------------------------------------
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tools ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rate_limits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

-- ------------------------------------------------------------------------------
-- 3. Table Policies
-- ------------------------------------------------------------------------------

-- admin_users: admin can read own row; no public access
CREATE POLICY "Admin can read admin_users"
  ON public.admin_users FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

-- categories: public read, admin full access
CREATE POLICY "Public can read categories"
  ON public.categories FOR SELECT
  TO anon, authenticated
  USING (TRUE);

CREATE POLICY "Admin can manage categories"
  ON public.categories FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- projects: public read only published, admin full access
CREATE POLICY "Public can read published projects"
  ON public.projects FOR SELECT
  TO anon, authenticated
  USING (status = 'published' OR public.is_admin());

CREATE POLICY "Admin can manage projects"
  ON public.projects FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- project_images: public read for published projects, admin full access
CREATE POLICY "Public can read images of published projects"
  ON public.project_images FOR SELECT
  TO anon, authenticated
  USING (
    public.is_admin()
    OR EXISTS (
      SELECT 1 FROM public.projects p
      WHERE p.id = project_images.project_id
        AND p.status = 'published'
    )
  );

CREATE POLICY "Admin can manage project_images"
  ON public.project_images FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- tools: public read, admin full access
CREATE POLICY "Public can read tools"
  ON public.tools FOR SELECT
  TO anon, authenticated
  USING (TRUE);

CREATE POLICY "Admin can manage tools"
  ON public.tools FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- messages: public insert only; admin can read/update/delete
CREATE POLICY "Public can insert messages"
  ON public.messages FOR INSERT
  TO anon, authenticated
  WITH CHECK (TRUE);

CREATE POLICY "Admin can manage messages"
  ON public.messages FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- rate_limits: no public access (accessed via service_role on server only)
CREATE POLICY "Admin can manage rate_limits"
  ON public.rate_limits FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- site_settings: public read, admin full access
CREATE POLICY "Public can read site_settings"
  ON public.site_settings FOR SELECT
  TO anon, authenticated
  USING (TRUE);

CREATE POLICY "Admin can manage site_settings"
  ON public.site_settings FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ------------------------------------------------------------------------------
-- 4. Storage Buckets & Policies
-- ------------------------------------------------------------------------------
INSERT INTO storage.buckets (id, name, public)
VALUES
  ('project-images', 'project-images', TRUE),
  ('models', 'models', TRUE),
  ('site-assets', 'site-assets', TRUE)
ON CONFLICT (id) DO NOTHING;

-- Public read for all 3 buckets
CREATE POLICY "Public read access for portfolio storage"
  ON storage.objects FOR SELECT
  TO anon, authenticated
  USING (bucket_id IN ('project-images', 'models', 'site-assets'));

-- Admin-only insert/update/delete for all 3 buckets
CREATE POLICY "Admin insert access for portfolio storage"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id IN ('project-images', 'models', 'site-assets')
    AND public.is_admin()
  );

CREATE POLICY "Admin update access for portfolio storage"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (
    bucket_id IN ('project-images', 'models', 'site-assets')
    AND public.is_admin()
  );

CREATE POLICY "Admin delete access for portfolio storage"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id IN ('project-images', 'models', 'site-assets')
    AND public.is_admin()
  );

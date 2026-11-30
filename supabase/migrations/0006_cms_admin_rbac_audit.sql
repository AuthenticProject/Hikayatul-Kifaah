-- 0006_cms_admin_rbac_audit.sql
-- Phase 03: Advanced CMS, Admin role, Homepage Editor config, Safe Media Deletion, and Audit Log RLS.

-- 1. Ensure 'admin' role exists in public.roles
INSERT INTO public.roles (code, label, description)
VALUES ('admin', 'Administrator', 'Manage content, media, members, and operational settings.')
ON CONFLICT (code) DO NOTHING;

-- 2. Extend site_settings for Homepage Editor (featured items, hero image, section order)
ALTER TABLE public.site_settings
  ADD COLUMN IF NOT EXISTS hero_image_media_id uuid REFERENCES public.media_assets(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS featured_activity_ids uuid[] NOT NULL DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS featured_journal_ids uuid[] NOT NULL DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS featured_album_ids uuid[] NOT NULL DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS section_order text[] NOT NULL DEFAULT ARRAY['journey', 'journal', 'people', 'archive'];

-- 3. Prevent accidental deletion of media_assets referenced by content or profiles
CREATE OR REPLACE FUNCTION public.prevent_referenced_media_delete()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  IF EXISTS (SELECT 1 FROM public.activities WHERE cover_media_id = OLD.id)
     OR EXISTS (SELECT 1 FROM public.journal_entries WHERE cover_media_id = OLD.id)
     OR EXISTS (SELECT 1 FROM public.albums WHERE cover_media_id = OLD.id)
     OR EXISTS (SELECT 1 FROM public.members WHERE portrait_media_id = OLD.id)
     OR EXISTS (SELECT 1 FROM public.profiles WHERE avatar_media_id = OLD.id)
     OR EXISTS (SELECT 1 FROM public.content_media WHERE media_id = OLD.id)
     OR EXISTS (SELECT 1 FROM public.site_settings WHERE hero_image_media_id = OLD.id)
  THEN
    RAISE EXCEPTION 'Cannot delete media asset % because it is currently referenced by content or profiles.', OLD.id;
  END IF;
  RETURN OLD;
END;
$$;

DROP TRIGGER IF EXISTS trg_prevent_referenced_media_delete ON public.media_assets;
CREATE TRIGGER trg_prevent_referenced_media_delete
  BEFORE DELETE ON public.media_assets
  FOR EACH ROW
  EXECUTE FUNCTION public.prevent_referenced_media_delete();

-- 4. Grant 'admin' operational RLS policies across CMS tables
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'activities_admin_all' AND tablename = 'activities') THEN
    CREATE POLICY "activities_admin_all" ON public.activities FOR ALL TO authenticated
      USING (public.auth_role() IN ('super_admin', 'admin', 'editor'))
      WITH CHECK (public.auth_role() IN ('super_admin', 'admin', 'editor'));
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'journal_admin_all' AND tablename = 'journal_entries') THEN
    CREATE POLICY "journal_admin_all" ON public.journal_entries FOR ALL TO authenticated
      USING (public.auth_role() IN ('super_admin', 'admin', 'editor'))
      WITH CHECK (public.auth_role() IN ('super_admin', 'admin', 'editor'));
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'timeline_admin_all' AND tablename = 'timeline_events') THEN
    CREATE POLICY "timeline_admin_all" ON public.timeline_events FOR ALL TO authenticated
      USING (public.auth_role() IN ('super_admin', 'admin', 'editor'))
      WITH CHECK (public.auth_role() IN ('super_admin', 'admin', 'editor'));
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'albums_admin_all' AND tablename = 'albums') THEN
    CREATE POLICY "albums_admin_all" ON public.albums FOR ALL TO authenticated
      USING (public.auth_role() IN ('super_admin', 'admin', 'editor'))
      WITH CHECK (public.auth_role() IN ('super_admin', 'admin', 'editor'));
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'members_admin_all' AND tablename = 'members') THEN
    CREATE POLICY "members_admin_all" ON public.members FOR ALL TO authenticated
      USING (public.auth_role() IN ('super_admin', 'admin', 'editor'))
      WITH CHECK (public.auth_role() IN ('super_admin', 'admin', 'editor'));
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'divisions_admin_all' AND tablename = 'divisions') THEN
    CREATE POLICY "divisions_admin_all" ON public.divisions FOR ALL TO authenticated
      USING (public.auth_role() IN ('super_admin', 'admin', 'editor'))
      WITH CHECK (public.auth_role() IN ('super_admin', 'admin', 'editor'));
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'media_admin_all' AND tablename = 'media_assets') THEN
    CREATE POLICY "media_admin_all" ON public.media_assets FOR ALL TO authenticated
      USING (public.auth_role() IN ('super_admin', 'admin', 'editor'))
      WITH CHECK (public.auth_role() IN ('super_admin', 'admin', 'editor'));
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'settings_admin_update' AND tablename = 'site_settings') THEN
    CREATE POLICY "settings_admin_update" ON public.site_settings FOR UPDATE TO authenticated
      USING (public.auth_role() IN ('super_admin', 'admin'))
      WITH CHECK (public.auth_role() IN ('super_admin', 'admin'));
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'audit_logs_select_admin' AND tablename = 'audit_logs') THEN
    CREATE POLICY "audit_logs_select_admin" ON public.audit_logs FOR SELECT TO authenticated
      USING (public.auth_role() IN ('super_admin', 'admin', 'editor'));
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'audit_logs_insert_authenticated' AND tablename = 'audit_logs') THEN
    CREATE POLICY "audit_logs_insert_authenticated" ON public.audit_logs FOR INSERT TO authenticated
      WITH CHECK (auth.uid() IS NOT NULL);
  END IF;
END $$;

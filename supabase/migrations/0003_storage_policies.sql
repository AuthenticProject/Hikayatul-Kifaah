-- 0003_storage_policies.sql
-- Storage bucket definitions and access policies.
-- All buckets are PRIVATE (public = false).
-- Signed URLs are used for all media delivery.
-- File size and MIME type are enforced at the storage policy level.

-- ---------------------------------------------------------------------------
-- Create Buckets (run via Supabase Dashboard SQL or CLI migrations)
-- NOTE: storage.buckets DDL requires superuser; run this in Dashboard.
-- ---------------------------------------------------------------------------

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES
  ('member-avatars',   'member-avatars',   false, 5242880,
   ARRAY['image/jpeg','image/png','image/webp']),
  ('journal-media',    'journal-media',    false, 104857600,
   ARRAY['image/jpeg','image/png','image/webp','image/gif','video/mp4','video/webm']),
  ('activity-media',   'activity-media',   false, 104857600,
   ARRAY['image/jpeg','image/png','image/webp','image/gif','video/mp4','video/webm']),
  ('archive-media',    'archive-media',    false, 104857600,
   ARRAY['image/jpeg','image/png','image/webp','image/gif','video/mp4','video/webm']),
  ('submission-temp',  'submission-temp',  false, 104857600,
   ARRAY['image/jpeg','image/png','image/webp','image/gif','video/mp4','video/webm']),
  ('identity-assets',  'identity-assets',  false, 20971520,
   ARRAY['image/jpeg','image/png','image/webp','image/svg+xml','application/pdf'])
ON CONFLICT (id) DO NOTHING;

-- ---------------------------------------------------------------------------
-- STORAGE RLS POLICIES
-- ---------------------------------------------------------------------------

-- ---- member-avatars ----
CREATE POLICY "avatars_read_authenticated"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (bucket_id = 'member-avatars');

CREATE POLICY "avatars_upload_self"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'member-avatars'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );

CREATE POLICY "avatars_update_self_or_admin"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'member-avatars'
    AND (
      (storage.foldername(name))[1] = auth.uid()::text
      OR public.auth_role() IN ('super_admin')
    )
  );

CREATE POLICY "avatars_delete_super_admin"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'member-avatars' AND public.auth_role() = 'super_admin');

-- ---- journal-media ----
CREATE POLICY "journal_media_read_authenticated"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (bucket_id = 'journal-media');

CREATE POLICY "journal_media_upload_editor_plus"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'journal-media'
    AND public.auth_role() IN ('super_admin', 'editor')
  );

CREATE POLICY "journal_media_delete_super_admin"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'journal-media' AND public.auth_role() = 'super_admin');

-- ---- activity-media ----
CREATE POLICY "activity_media_read_authenticated"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (bucket_id = 'activity-media');

CREATE POLICY "activity_media_upload_editor_plus"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'activity-media'
    AND public.auth_role() IN ('super_admin', 'editor')
  );

CREATE POLICY "activity_media_delete_super_admin"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'activity-media' AND public.auth_role() = 'super_admin');

-- ---- archive-media ----
CREATE POLICY "archive_media_read_authenticated"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (bucket_id = 'archive-media');

CREATE POLICY "archive_media_upload_editor_plus"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'archive-media'
    AND public.auth_role() IN ('super_admin', 'editor')
  );

CREATE POLICY "archive_media_delete_super_admin"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'archive-media' AND public.auth_role() = 'super_admin');

-- ---- submission-temp ----
-- Contributors upload to their own folder: submission-temp/{user_id}/{submission_id}/{filename}
CREATE POLICY "submission_temp_read_own_or_editor"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (
    bucket_id = 'submission-temp'
    AND (
      (storage.foldername(name))[1] = auth.uid()::text
      OR public.auth_role() IN ('super_admin', 'editor')
    )
  );

CREATE POLICY "submission_temp_upload_contributor"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'submission-temp'
    AND (storage.foldername(name))[1] = auth.uid()::text
    AND public.auth_role() IN ('super_admin', 'editor', 'contributor')
  );

CREATE POLICY "submission_temp_delete_own_or_editor"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'submission-temp'
    AND (
      (storage.foldername(name))[1] = auth.uid()::text
      OR public.auth_role() IN ('super_admin', 'editor')
    )
  );

-- ---- identity-assets ----
CREATE POLICY "identity_assets_read_authenticated"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (bucket_id = 'identity-assets');

CREATE POLICY "identity_assets_write_editor_plus"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'identity-assets'
    AND public.auth_role() IN ('super_admin', 'editor')
  );

CREATE POLICY "identity_assets_delete_super_admin"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'identity-assets' AND public.auth_role() = 'super_admin');

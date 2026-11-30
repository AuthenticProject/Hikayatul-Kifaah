-- 0002_rls_policies.sql
-- Row-Level Security for all public-facing tables.
-- Principle: DENY ALL by default, then whitelist by role.
-- Roles are ALWAYS read server-side from profiles.role_code — never from JWT claims alone.

-- ---------------------------------------------------------------------------
-- Helper function: get role for authenticated user (SECURITY DEFINER)
-- Runs as the postgres superuser, explicit search_path prevents hijacking.
-- ---------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.auth_role()
RETURNS text
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT role_code FROM public.profiles WHERE id = auth.uid() AND is_active = true LIMIT 1;
$$;

-- ---------------------------------------------------------------------------
-- Enable RLS on all tables
-- ---------------------------------------------------------------------------
ALTER TABLE public.profiles            ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.roles               ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media_assets        ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.divisions           ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.members             ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.member_divisions    ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.identity_pages      ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.identity_elements   ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activities          ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activity_divisions  ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.journal_entries     ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.timeline_events     ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.albums              ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.content_media       ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.submissions         ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.submission_media    ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reactions           ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.guestbook_entries   ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings       ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.content_revisions   ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs          ENABLE ROW LEVEL SECURITY;

-- ---------------------------------------------------------------------------
-- ROLES (lookup table - all authenticated users can read)
-- ---------------------------------------------------------------------------
CREATE POLICY "roles_select_authenticated"
  ON public.roles FOR SELECT
  TO authenticated
  USING (true);

-- ---------------------------------------------------------------------------
-- PROFILES
-- ---------------------------------------------------------------------------
-- Users see their own profile; Super Admin & Editor see all active profiles
CREATE POLICY "profiles_select_self"
  ON public.profiles FOR SELECT
  TO authenticated
  USING (id = auth.uid());

CREATE POLICY "profiles_select_admin_editor"
  ON public.profiles FOR SELECT
  TO authenticated
  USING (public.auth_role() IN ('super_admin', 'editor'));

-- Only super_admin can INSERT/UPDATE/DELETE profiles (account provisioning)
CREATE POLICY "profiles_insert_super_admin"
  ON public.profiles FOR INSERT
  TO authenticated
  WITH CHECK (public.auth_role() = 'super_admin');

CREATE POLICY "profiles_update_super_admin"
  ON public.profiles FOR UPDATE
  TO authenticated
  USING (public.auth_role() = 'super_admin')
  WITH CHECK (public.auth_role() = 'super_admin');

-- Users can update their own avatar/name only (not role, not is_active)
CREATE POLICY "profiles_update_self_limited"
  ON public.profiles FOR UPDATE
  TO authenticated
  USING (id = auth.uid())
  WITH CHECK (
    id = auth.uid()
    AND role_code = (SELECT role_code FROM public.profiles WHERE id = auth.uid())
    AND is_active = (SELECT is_active FROM public.profiles WHERE id = auth.uid())
  );

CREATE POLICY "profiles_delete_super_admin"
  ON public.profiles FOR DELETE
  TO authenticated
  USING (public.auth_role() = 'super_admin');

-- ---------------------------------------------------------------------------
-- MEDIA ASSETS
-- ---------------------------------------------------------------------------
-- All authenticated active users can read published media
CREATE POLICY "media_select_authenticated"
  ON public.media_assets FOR SELECT
  TO authenticated
  USING (
    is_published = true
    OR uploaded_by = auth.uid()
    OR public.auth_role() IN ('super_admin', 'editor')
  );

-- Contributors can insert their own media (bucket constrained by storage policy)
CREATE POLICY "media_insert_contributor_plus"
  ON public.media_assets FOR INSERT
  TO authenticated
  WITH CHECK (
    uploaded_by = auth.uid()
    AND public.auth_role() IN ('super_admin', 'editor', 'contributor')
  );

-- Editors and super_admin can update any media; contributors only their own un-published
CREATE POLICY "media_update_editor_plus"
  ON public.media_assets FOR UPDATE
  TO authenticated
  USING (
    public.auth_role() IN ('super_admin', 'editor')
    OR (uploaded_by = auth.uid() AND is_published = false)
  );

CREATE POLICY "media_delete_super_admin"
  ON public.media_assets FOR DELETE
  TO authenticated
  USING (public.auth_role() = 'super_admin');

-- ---------------------------------------------------------------------------
-- DIVISIONS
-- ---------------------------------------------------------------------------
CREATE POLICY "divisions_select_authenticated"
  ON public.divisions FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "divisions_write_super_admin"
  ON public.divisions FOR ALL
  TO authenticated
  USING (public.auth_role() = 'super_admin')
  WITH CHECK (public.auth_role() = 'super_admin');

-- ---------------------------------------------------------------------------
-- MEMBERS
-- ---------------------------------------------------------------------------
CREATE POLICY "members_select_authenticated"
  ON public.members FOR SELECT
  TO authenticated
  USING (is_active = true OR public.auth_role() IN ('super_admin', 'editor'));

CREATE POLICY "members_write_super_admin"
  ON public.members FOR ALL
  TO authenticated
  USING (public.auth_role() = 'super_admin')
  WITH CHECK (public.auth_role() = 'super_admin');

-- Editors can manage member directory (not provision accounts)
CREATE POLICY "members_write_editor"
  ON public.members FOR INSERT
  TO authenticated
  WITH CHECK (public.auth_role() = 'editor');

CREATE POLICY "members_update_editor"
  ON public.members FOR UPDATE
  TO authenticated
  USING (public.auth_role() = 'editor');

-- ---------------------------------------------------------------------------
-- MEMBER_DIVISIONS
-- ---------------------------------------------------------------------------
CREATE POLICY "member_divisions_select_authenticated"
  ON public.member_divisions FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "member_divisions_write_admin_editor"
  ON public.member_divisions FOR ALL
  TO authenticated
  USING (public.auth_role() IN ('super_admin', 'editor'))
  WITH CHECK (public.auth_role() IN ('super_admin', 'editor'));

-- ---------------------------------------------------------------------------
-- IDENTITY PAGES
-- ---------------------------------------------------------------------------
CREATE POLICY "identity_pages_select_published"
  ON public.identity_pages FOR SELECT
  TO authenticated
  USING (status = 'published' OR public.auth_role() IN ('super_admin', 'editor'));

CREATE POLICY "identity_pages_write_editor_plus"
  ON public.identity_pages FOR ALL
  TO authenticated
  USING (public.auth_role() IN ('super_admin', 'editor'))
  WITH CHECK (public.auth_role() IN ('super_admin', 'editor'));

-- ---------------------------------------------------------------------------
-- IDENTITY ELEMENTS
-- ---------------------------------------------------------------------------
CREATE POLICY "identity_elements_select"
  ON public.identity_elements FOR SELECT
  TO authenticated
  USING (status = 'published' OR public.auth_role() IN ('super_admin', 'editor'));

CREATE POLICY "identity_elements_write_editor_plus"
  ON public.identity_elements FOR ALL
  TO authenticated
  USING (public.auth_role() IN ('super_admin', 'editor'))
  WITH CHECK (public.auth_role() IN ('super_admin', 'editor'));

-- ---------------------------------------------------------------------------
-- ACTIVITIES
-- ---------------------------------------------------------------------------
CREATE POLICY "activities_select_published"
  ON public.activities FOR SELECT
  TO authenticated
  USING (status = 'published' OR public.auth_role() IN ('super_admin', 'editor'));

CREATE POLICY "activities_write_editor_plus"
  ON public.activities FOR ALL
  TO authenticated
  USING (public.auth_role() IN ('super_admin', 'editor'))
  WITH CHECK (public.auth_role() IN ('super_admin', 'editor'));

CREATE POLICY "activity_divisions_select"
  ON public.activity_divisions FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "activity_divisions_write_editor_plus"
  ON public.activity_divisions FOR ALL
  TO authenticated
  USING (public.auth_role() IN ('super_admin', 'editor'))
  WITH CHECK (public.auth_role() IN ('super_admin', 'editor'));

-- ---------------------------------------------------------------------------
-- JOURNAL ENTRIES
-- ---------------------------------------------------------------------------
CREATE POLICY "journal_select_published"
  ON public.journal_entries FOR SELECT
  TO authenticated
  USING (status = 'published' OR public.auth_role() IN ('super_admin', 'editor'));

CREATE POLICY "journal_write_editor_plus"
  ON public.journal_entries FOR ALL
  TO authenticated
  USING (public.auth_role() IN ('super_admin', 'editor'))
  WITH CHECK (public.auth_role() IN ('super_admin', 'editor'));

-- ---------------------------------------------------------------------------
-- TIMELINE EVENTS
-- ---------------------------------------------------------------------------
CREATE POLICY "timeline_select_published"
  ON public.timeline_events FOR SELECT
  TO authenticated
  USING (status = 'published' OR public.auth_role() IN ('super_admin', 'editor'));

CREATE POLICY "timeline_write_editor_plus"
  ON public.timeline_events FOR ALL
  TO authenticated
  USING (public.auth_role() IN ('super_admin', 'editor'))
  WITH CHECK (public.auth_role() IN ('super_admin', 'editor'));

-- ---------------------------------------------------------------------------
-- ALBUMS
-- ---------------------------------------------------------------------------
CREATE POLICY "albums_select_published"
  ON public.albums FOR SELECT
  TO authenticated
  USING (status = 'published' OR public.auth_role() IN ('super_admin', 'editor'));

CREATE POLICY "albums_write_editor_plus"
  ON public.albums FOR ALL
  TO authenticated
  USING (public.auth_role() IN ('super_admin', 'editor'))
  WITH CHECK (public.auth_role() IN ('super_admin', 'editor'));

-- ---------------------------------------------------------------------------
-- CONTENT MEDIA
-- ---------------------------------------------------------------------------
CREATE POLICY "content_media_select_authenticated"
  ON public.content_media FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "content_media_write_editor_plus"
  ON public.content_media FOR ALL
  TO authenticated
  USING (public.auth_role() IN ('super_admin', 'editor'))
  WITH CHECK (public.auth_role() IN ('super_admin', 'editor'));

-- ---------------------------------------------------------------------------
-- SUBMISSIONS
-- ---------------------------------------------------------------------------
-- Contributors can see and create their own submissions only
CREATE POLICY "submissions_select_own"
  ON public.submissions FOR SELECT
  TO authenticated
  USING (
    contributor_id = auth.uid()
    OR public.auth_role() IN ('super_admin', 'editor')
  );

CREATE POLICY "submissions_insert_contributor"
  ON public.submissions FOR INSERT
  TO authenticated
  WITH CHECK (
    contributor_id = auth.uid()
    AND public.auth_role() IN ('super_admin', 'editor', 'contributor')
  );

-- Contributors can update their own PENDING submissions only
CREATE POLICY "submissions_update_own_pending"
  ON public.submissions FOR UPDATE
  TO authenticated
  USING (
    (contributor_id = auth.uid() AND status = 'pending_review')
    OR public.auth_role() IN ('super_admin', 'editor')
  );

CREATE POLICY "submissions_delete_super_admin"
  ON public.submissions FOR DELETE
  TO authenticated
  USING (public.auth_role() = 'super_admin');

-- ---------------------------------------------------------------------------
-- SUBMISSION MEDIA
-- ---------------------------------------------------------------------------
CREATE POLICY "submission_media_select"
  ON public.submission_media FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.submissions s
      WHERE s.id = submission_id AND (
        s.contributor_id = auth.uid()
        OR public.auth_role() IN ('super_admin', 'editor')
      )
    )
  );

CREATE POLICY "submission_media_insert_contributor"
  ON public.submission_media FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.submissions s
      WHERE s.id = submission_id AND s.contributor_id = auth.uid()
    )
    AND public.auth_role() IN ('super_admin', 'editor', 'contributor')
  );

CREATE POLICY "submission_media_delete_contributor_or_admin"
  ON public.submission_media FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.submissions s
      WHERE s.id = submission_id AND (
        (s.contributor_id = auth.uid() AND s.status = 'pending_review')
        OR public.auth_role() IN ('super_admin', 'editor')
      )
    )
  );

-- ---------------------------------------------------------------------------
-- REACTIONS
-- ---------------------------------------------------------------------------
-- All members can read reactions; they can only manage their own
CREATE POLICY "reactions_select_authenticated"
  ON public.reactions FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "reactions_insert_own"
  ON public.reactions FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "reactions_delete_own"
  ON public.reactions FOR DELETE
  TO authenticated
  USING (user_id = auth.uid());

-- ---------------------------------------------------------------------------
-- GUESTBOOK
-- ---------------------------------------------------------------------------
-- Everyone sees approved entries; authors see their own pending ones
CREATE POLICY "guestbook_select_approved_or_own"
  ON public.guestbook_entries FOR SELECT
  TO authenticated
  USING (
    status = 'approved'
    OR author_id = auth.uid()
    OR public.auth_role() IN ('super_admin', 'editor')
  );

CREATE POLICY "guestbook_insert_member"
  ON public.guestbook_entries FOR INSERT
  TO authenticated
  WITH CHECK (author_id = auth.uid());

-- Only editors/super_admin can moderate (approve/reject)
CREATE POLICY "guestbook_update_moderator"
  ON public.guestbook_entries FOR UPDATE
  TO authenticated
  USING (public.auth_role() IN ('super_admin', 'editor'));

CREATE POLICY "guestbook_delete_super_admin"
  ON public.guestbook_entries FOR DELETE
  TO authenticated
  USING (public.auth_role() = 'super_admin');

-- ---------------------------------------------------------------------------
-- SITE SETTINGS
-- ---------------------------------------------------------------------------
-- All authenticated users can read settings (needed for archive mode check)
CREATE POLICY "site_settings_select_authenticated"
  ON public.site_settings FOR SELECT
  TO authenticated
  USING (true);

-- Only super_admin can modify settings
CREATE POLICY "site_settings_write_super_admin"
  ON public.site_settings FOR ALL
  TO authenticated
  USING (public.auth_role() = 'super_admin')
  WITH CHECK (public.auth_role() = 'super_admin');

-- ---------------------------------------------------------------------------
-- CONTENT REVISIONS
-- ---------------------------------------------------------------------------
CREATE POLICY "revisions_select_editor_plus"
  ON public.content_revisions FOR SELECT
  TO authenticated
  USING (public.auth_role() IN ('super_admin', 'editor'));

-- Revisions are INSERT-only via trusted functions; no UPDATE/DELETE from client
CREATE POLICY "revisions_insert_editor_plus"
  ON public.content_revisions FOR INSERT
  TO authenticated
  WITH CHECK (public.auth_role() IN ('super_admin', 'editor'));

-- ---------------------------------------------------------------------------
-- AUDIT LOGS (append-only from client; no UPDATE/DELETE)
-- ---------------------------------------------------------------------------
CREATE POLICY "audit_logs_select_super_admin"
  ON public.audit_logs FOR SELECT
  TO authenticated
  USING (public.auth_role() = 'super_admin');

CREATE POLICY "audit_logs_insert_authenticated"
  ON public.audit_logs FOR INSERT
  TO authenticated
  WITH CHECK (actor_id = auth.uid());

-- NO UPDATE or DELETE policies on audit_logs — immutable by design

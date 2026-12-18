CREATE TABLE public.quiz_entries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  contact_no text NOT NULL,
  answer text NOT NULL,
  is_correct boolean NOT NULL,
  photo_path text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.quiz_entries TO service_role;
ALTER TABLE public.quiz_entries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Visitors can upload their quiz photos"
  ON storage.objects
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    bucket_id = 'tour-quiz-photos'
    AND name ~ '^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\.(jpg|jpeg|png|webp)$'
  );
CREATE TABLE public.guestbook_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  author text NOT NULL CHECK (char_length(author) <= 30),
  content text NOT NULL CHECK (char_length(content) <= 300),
  color_index int NOT NULL CHECK (color_index BETWEEN 0 AND 5),
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT ON public.guestbook_messages TO anon, authenticated;
GRANT ALL ON public.guestbook_messages TO service_role;

ALTER TABLE public.guestbook_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read guestbook messages"
ON public.guestbook_messages
FOR SELECT
TO anon, authenticated
USING (true);

CREATE POLICY "Anyone can add guestbook messages"
ON public.guestbook_messages
FOR INSERT
TO anon, authenticated
WITH CHECK (true);

ALTER PUBLICATION supabase_realtime ADD TABLE public.guestbook_messages;
CREATE TABLE public.demo_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  artista text NOT NULL,
  email text NOT NULL,
  tipo text NOT NULL,
  contiene_samples boolean NOT NULL,
  samples_liberados boolean,
  voces_ia boolean NOT NULL,
  exclusivo boolean NOT NULL,
  instagram text,
  acerca text,
  archivos text[] NOT NULL DEFAULT '{}',
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.demo_submissions TO anon, authenticated;
GRANT ALL ON public.demo_submissions TO service_role;
ALTER TABLE public.demo_submissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Cualquiera puede enviar demos" ON public.demo_submissions
FOR INSERT TO anon, authenticated
WITH CHECK (
  length(btrim(artista)) BETWEEN 1 AND 120
  AND length(email) BETWEEN 3 AND 255
  AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND tipo IN ('demo','promo')
  AND (instagram IS NULL OR length(instagram) <= 60)
  AND (acerca IS NULL OR length(acerca) <= 3000)
  AND cardinality(archivos) BETWEEN 1 AND 10
);
CREATE POLICY "Cualquiera puede subir demos" ON storage.objects
FOR INSERT TO anon, authenticated
WITH CHECK (bucket_id = 'demos' AND (storage.foldername(name))[1] = 'envios');
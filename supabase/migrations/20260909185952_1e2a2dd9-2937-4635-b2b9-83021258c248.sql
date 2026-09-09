CREATE TABLE public.preregistros_aniversario (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre text NOT NULL,
  email text NOT NULL UNIQUE,
  telefono text,
  consentimiento boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT INSERT ON public.preregistros_aniversario TO anon, authenticated;
GRANT ALL ON public.preregistros_aniversario TO service_role;

ALTER TABLE public.preregistros_aniversario ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Cualquiera puede pre-registrarse"
ON public.preregistros_aniversario
FOR INSERT
TO anon, authenticated
WITH CHECK (true);

CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$ BEGIN NEW.updated_at = now(); RETURN NEW; END; $$
LANGUAGE plpgsql SET search_path = public;

CREATE TRIGGER update_preregistros_aniversario_updated_at
BEFORE UPDATE ON public.preregistros_aniversario
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
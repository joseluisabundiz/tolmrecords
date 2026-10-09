-- Registro general de Tölm Records (home). Aplicado en producción vía Lovable.
CREATE TABLE IF NOT EXISTS public.registros_tolm (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre text NOT NULL CHECK (char_length(btrim(nombre)) > 0),
  apellido text NOT NULL CHECK (char_length(btrim(apellido)) > 0),
  email text NOT NULL CHECK (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  telefono text NOT NULL CHECK (char_length(regexp_replace(telefono, '\D', '', 'g')) >= 8),
  consentimiento boolean NOT NULL DEFAULT false,
  idioma text,
  origen text NOT NULL DEFAULT 'home',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX IF NOT EXISTS registros_tolm_email_unique ON public.registros_tolm (lower(email));

GRANT INSERT ON public.registros_tolm TO anon, authenticated;
GRANT ALL ON public.registros_tolm TO service_role;

ALTER TABLE public.registros_tolm ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Cualquiera puede registrarse"
ON public.registros_tolm
FOR INSERT
TO anon, authenticated
WITH CHECK (true);

CREATE TRIGGER update_registros_tolm_updated_at
BEFORE UPDATE ON public.registros_tolm
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

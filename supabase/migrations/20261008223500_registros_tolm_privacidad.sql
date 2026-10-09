-- Aceptación obligatoria del aviso de privacidad. Aplicado en producción vía Lovable.
ALTER TABLE public.registros_tolm
  ADD COLUMN IF NOT EXISTS acepta_privacidad boolean NOT NULL DEFAULT false
  CONSTRAINT registros_tolm_privacidad_check CHECK (acepta_privacidad = true);

-- Lada (código de país) y teléfono mínimo de 10 dígitos. Aplicado en producción vía Lovable.
ALTER TABLE public.registros_tolm
  ADD COLUMN IF NOT EXISTS lada text NOT NULL DEFAULT '+52' CHECK (lada ~ '^\+[0-9]{1,4}$'),
  ADD COLUMN IF NOT EXISTS pais text NOT NULL DEFAULT 'MX' CHECK (pais ~ '^[A-Z]{2}$');

ALTER TABLE public.registros_tolm DROP CONSTRAINT IF EXISTS registros_tolm_telefono_check;
ALTER TABLE public.registros_tolm
  ADD CONSTRAINT registros_tolm_telefono_check
  CHECK (telefono ~ '^[0-9]{10,15}$');

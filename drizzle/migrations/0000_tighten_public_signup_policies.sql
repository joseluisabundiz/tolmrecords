DROP POLICY IF EXISTS "Cualquiera puede registrarse" ON public.registros_tolm;
CREATE POLICY "Cualquiera puede registrarse" ON public.registros_tolm
FOR INSERT TO anon, authenticated
WITH CHECK (
  consentimiento = true
  AND length(btrim(nombre)) BETWEEN 1 AND 100
  AND length(btrim(apellido)) BETWEEN 1 AND 100
  AND length(email) BETWEEN 3 AND 255
  AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND length(telefono) BETWEEN 4 AND 30
  AND length(lada) <= 8
  AND length(pais) <= 4
  AND length(origen) <= 50
  AND (idioma IS NULL OR length(idioma) <= 10)
);

DROP POLICY IF EXISTS "Cualquiera puede pre-registrarse" ON public.preregistros_aniversario;
CREATE POLICY "Cualquiera puede pre-registrarse" ON public.preregistros_aniversario
FOR INSERT TO anon, authenticated
WITH CHECK (
  consentimiento = true
  AND length(btrim(nombre)) BETWEEN 1 AND 100
  AND length(email) BETWEEN 3 AND 255
  AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND (telefono IS NULL OR length(telefono) <= 30)
);
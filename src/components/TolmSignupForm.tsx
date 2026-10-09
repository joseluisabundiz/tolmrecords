import { useEffect, useRef, useState } from "react";

import { useI18n } from "@/lib/i18n";
import { supabase } from "@/integrations/supabase/client";

type FieldName = "nombre" | "apellido" | "email" | "telefono";
type Errors = Partial<Record<FieldName, string>>;

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const MIN_PHONE_DIGITS = 10;

// Country dial codes ("lada"). Flags are served as images (emoji flags don't
// render on Windows), from flagcdn.com.
const COUNTRIES = [
  { iso: "MX", dial: "+52", es: "México", en: "Mexico" },
  { iso: "US", dial: "+1", es: "Estados Unidos", en: "United States" },
  { iso: "CA", dial: "+1", es: "Canadá", en: "Canada" },
  { iso: "ES", dial: "+34", es: "España", en: "Spain" },
  { iso: "AR", dial: "+54", es: "Argentina", en: "Argentina" },
  { iso: "CO", dial: "+57", es: "Colombia", en: "Colombia" },
  { iso: "CL", dial: "+56", es: "Chile", en: "Chile" },
  { iso: "PE", dial: "+51", es: "Perú", en: "Peru" },
  { iso: "BR", dial: "+55", es: "Brasil", en: "Brazil" },
  { iso: "VE", dial: "+58", es: "Venezuela", en: "Venezuela" },
  { iso: "EC", dial: "+593", es: "Ecuador", en: "Ecuador" },
  { iso: "UY", dial: "+598", es: "Uruguay", en: "Uruguay" },
  { iso: "PY", dial: "+595", es: "Paraguay", en: "Paraguay" },
  { iso: "BO", dial: "+591", es: "Bolivia", en: "Bolivia" },
  { iso: "GT", dial: "+502", es: "Guatemala", en: "Guatemala" },
  { iso: "SV", dial: "+503", es: "El Salvador", en: "El Salvador" },
  { iso: "HN", dial: "+504", es: "Honduras", en: "Honduras" },
  { iso: "NI", dial: "+505", es: "Nicaragua", en: "Nicaragua" },
  { iso: "CR", dial: "+506", es: "Costa Rica", en: "Costa Rica" },
  { iso: "PA", dial: "+507", es: "Panamá", en: "Panama" },
  { iso: "CU", dial: "+53", es: "Cuba", en: "Cuba" },
  { iso: "DO", dial: "+1", es: "Rep. Dominicana", en: "Dominican Rep." },
  { iso: "PR", dial: "+1", es: "Puerto Rico", en: "Puerto Rico" },
  { iso: "FR", dial: "+33", es: "Francia", en: "France" },
  { iso: "DE", dial: "+49", es: "Alemania", en: "Germany" },
  { iso: "IT", dial: "+39", es: "Italia", en: "Italy" },
  { iso: "GB", dial: "+44", es: "Reino Unido", en: "United Kingdom" },
] as const;

function Flag({ iso }: { iso: string }) {
  const code = iso.toLowerCase();
  return (
    <img
      src={`https://flagcdn.com/w40/${code}.png`}
      srcSet={`https://flagcdn.com/w40/${code}.png 1x, https://flagcdn.com/w80/${code}.png 2x`}
      width={20}
      height={15}
      alt=""
      aria-hidden
      loading="lazy"
      className="h-[15px] w-5 shrink-0 object-cover"
    />
  );
}

/**
 * General Tölm Records lead-capture form (not tied to a single event):
 * visitors leave first name, last name, email and phone to get preferential
 * info — new releases, shows, pre-sales — before anyone else.
 *
 * Writes into the `registros_tolm` table in Supabase (insert-only RLS policy
 * open to anon). Data is double-checked: here, with per-field messages that
 * point at whatever is missing or malformed, and again in the database via
 * NOT NULL / CHECK constraints.
 */
export function TolmSignupForm() {
  const { lang } = useI18n();
  const [values, setValues] = useState<Record<FieldName, string>>({
    nombre: "",
    apellido: "",
    email: "",
    telefono: "",
  });
  const [consentimiento, setConsentimiento] = useState(false);
  const [pais, setPais] = useState<string>("MX");
  const [dialOpen, setDialOpen] = useState(false);
  const dialRef = useRef<HTMLDivElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const refs = {
    nombre: useRef<HTMLInputElement>(null),
    apellido: useRef<HTMLInputElement>(null),
    email: useRef<HTMLInputElement>(null),
    telefono: useRef<HTMLInputElement>(null),
  };

  useEffect(() => {
    if (!dialOpen) return;
    const onDown = (e: MouseEvent | TouchEvent) => {
      if (dialRef.current && !dialRef.current.contains(e.target as Node)) setDialOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDialOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [dialOpen]);

  const copy = {
    es: {
      eyebrow: "★ Acceso preferencial ★",
      title: "Regístrate",
      desc: "Déjanos tus datos y recibe información preferencial de Tölm Records: nuevos lanzamientos, fiestas y preventas antes que nadie.",
      name: "Nombre",
      lastName: "Apellido",
      email: "Correo electrónico",
      phone: "Teléfono",
      consent: "Acepto recibir información de Tölm Records por correo o WhatsApp.",
      submit: "Quiero información preferencial",
      sending: "Enviando…",
      success: "¡Listo! Ya estás registrado. Te contactaremos pronto con información preferencial.",
      error: "Algo salió mal. Intenta de nuevo en un momento.",
      invalidData: "Revisa tus datos: alguno falta o no es válido.",
      missing: "Falta este dato",
      badEmail: "Escribe un correo válido (ej. nombre@correo.com)",
      badPhone: "Escribe tu teléfono a 10 dígitos (mínimo)",
      country: "País / lada",
      summary: "Faltan datos por completar. Revisa los campos marcados.",
    },
    en: {
      eyebrow: "★ Preferential access ★",
      title: "Sign up",
      desc: "Leave your info and get preferential Tölm Records updates: new releases, parties and pre-sales before anyone else.",
      name: "First name",
      lastName: "Last name",
      email: "Email",
      phone: "Phone",
      consent: "I agree to receive info from Tölm Records by email or WhatsApp.",
      submit: "Get preferential info",
      sending: "Sending…",
      success: "Done! You're registered. We'll reach out soon with preferential info.",
      error: "Something went wrong. Please try again in a moment.",
      invalidData: "Please review your info: something is missing or invalid.",
      missing: "This field is required",
      badEmail: "Enter a valid email (e.g. name@mail.com)",
      badPhone: "Enter your phone number (10 digits minimum)",
      country: "Country / dial code",
      summary: "Some info is missing. Please review the highlighted fields.",
    },
  }[lang];

  const country = COUNTRIES.find((c) => c.iso === pais) ?? COUNTRIES[0];

  const validate = (v: Record<FieldName, string>): Errors => {
    const next: Errors = {};
    if (!v.nombre.trim()) next.nombre = copy.missing;
    if (!v.apellido.trim()) next.apellido = copy.missing;
    if (!v.email.trim()) next.email = copy.missing;
    else if (!EMAIL_RE.test(v.email.trim())) next.email = copy.badEmail;
    if (!v.telefono.trim()) next.telefono = copy.missing;
    else if (v.telefono.replace(/\D/g, "").length < MIN_PHONE_DIGITS) next.telefono = copy.badPhone;
    return next;
  };

  const setField = (name: FieldName, value: string) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "loading") return;

    // Check #1: front-end — point at every missing/invalid field.
    const found = validate(values);
    setErrors(found);
    const firstBad = (Object.keys(found) as FieldName[])[0];
    if (firstBad) {
      setStatus("idle");
      setErrorMsg("");
      refs[firstBad].current?.focus();
      return;
    }

    setStatus("loading");
    setErrorMsg("");

    const { error } = await supabase.from("registros_tolm").insert({
      nombre: values.nombre.trim(),
      apellido: values.apellido.trim(),
      email: values.email.trim().toLowerCase(),
      telefono: values.telefono.replace(/\D/g, ""),
      lada: country.dial,
      pais: country.iso,
      consentimiento,
      idioma: lang,
      origen: "home",
    });

    if (error) {
      if (error.code === "23505") {
        // Already registered with this email — treat as success.
        setStatus("success");
      } else if (error.code === "23514" || error.code === "23502") {
        // Check #2: database constraints rejected the data.
        setStatus("error");
        setErrorMsg(copy.invalidData);
      } else {
        setStatus("error");
        setErrorMsg(copy.error);
      }
      return;
    }

    setStatus("success");
  };

  if (status === "success") {
    return (
      <div className="border-2 border-accent bg-accent/10 px-6 py-8 text-center sm:px-10">
        <p className="font-display text-2xl text-accent sm:text-3xl">★</p>
        <p className="mt-2 font-mono text-sm uppercase tracking-[0.12em] text-foreground/90">{copy.success}</p>
      </div>
    );
  }

  const inputClass = (name: FieldName) =>
    `mt-1.5 w-full border-2 bg-transparent px-3 py-2.5 text-sm text-foreground outline-none transition focus:border-accent ${
      errors[name] ? "border-red-500" : "border-foreground/30"
    }`;

  const hasErrors = Object.values(errors).some(Boolean);

  const field = (
    name: FieldName,
    label: string,
    type: "text" | "email" | "tel",
    autoComplete: string,
  ) => (
    <label className="block">
      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/60">{label} *</span>
      <input
        ref={refs[name]}
        type={type}
        autoComplete={autoComplete}
        inputMode={type === "tel" ? "tel" : undefined}
        value={values[name]}
        onChange={(e) => setField(name, e.target.value)}
        aria-invalid={errors[name] ? true : undefined}
        aria-describedby={errors[name] ? `err-${name}` : undefined}
        className={inputClass(name)}
      />
      {errors[name] && (
        <span id={`err-${name}`} role="alert" className="mt-1 block font-mono text-[10px] uppercase tracking-[0.12em] text-red-500">
          {errors[name]}
        </span>
      )}
    </label>
  );

  return (
    <div className="border-2 border-accent/60 px-6 py-8 sm:px-10">
      <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-accent motion-safe:animate-pulse">
        {copy.eyebrow}
      </p>
      <h2 className="mt-2 font-display text-3xl leading-none tracking-normal sm:text-4xl">{copy.title}</h2>
      <p className="mt-3 max-w-xl text-sm leading-6 text-foreground/70">{copy.desc}</p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          {field("nombre", copy.name, "text", "given-name")}
          {field("apellido", copy.lastName, "text", "family-name")}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {field("email", copy.email, "email", "email")}
          <div className="block">
            <label htmlFor="tolm-telefono" className="font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/60">
              {copy.phone} *
            </label>
            <div className="mt-1.5 flex gap-2">
              <div ref={dialRef} className="relative shrink-0">
                <button
                  type="button"
                  onClick={() => setDialOpen((o) => !o)}
                  aria-haspopup="listbox"
                  aria-expanded={dialOpen}
                  aria-label={`${copy.country}: ${country[lang]} ${country.dial}`}
                  className="flex h-full items-center gap-2 border-2 border-foreground/30 bg-transparent px-2.5 text-sm text-foreground outline-none transition focus:border-accent"
                >
                  <Flag iso={country.iso} />
                  <span className="font-mono text-xs">{country.dial}</span>
                  <span aria-hidden className="text-[9px] text-foreground/60">▼</span>
                </button>
                {dialOpen && (
                  <ul
                    role="listbox"
                    aria-label={copy.country}
                    className="absolute left-0 top-full z-30 mt-1 max-h-60 w-64 overflow-y-auto border-2 border-accent bg-background py-1 shadow-2xl"
                  >
                    {COUNTRIES.map((c) => (
                      <li key={c.iso} role="option" aria-selected={c.iso === pais}>
                        <button
                          type="button"
                          onClick={() => {
                            setPais(c.iso);
                            setDialOpen(false);
                            refs.telefono.current?.focus();
                          }}
                          className={`flex w-full items-center gap-3 px-3 py-2 text-left text-sm transition hover:bg-accent hover:text-ink ${
                            c.iso === pais ? "bg-accent/15 text-accent" : "text-foreground"
                          }`}
                        >
                          <Flag iso={c.iso} />
                          <span className="flex-1 truncate">{c[lang]}</span>
                          <span className="font-mono text-xs opacity-70">{c.dial}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <input
                id="tolm-telefono"
                ref={refs.telefono}
                type="tel"
                autoComplete="tel-national"
                inputMode="numeric"
                maxLength={15}
                value={values.telefono}
                onChange={(e) => setField("telefono", e.target.value.replace(/\D/g, ""))}
                aria-invalid={errors.telefono ? true : undefined}
                aria-describedby={errors.telefono ? "err-telefono" : undefined}
                className={`${inputClass("telefono")} !mt-0 min-w-0 flex-1`}
              />
            </div>
            {errors.telefono && (
              <span id="err-telefono" role="alert" className="mt-1 block font-mono text-[10px] uppercase tracking-[0.12em] text-red-500">
                {errors.telefono}
              </span>
            )}
          </div>
        </div>

        <label className="flex items-start gap-2.5">
          <input
            type="checkbox"
            checked={consentimiento}
            onChange={(e) => setConsentimiento(e.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 accent-accent"
          />
          <span className="text-xs leading-5 text-foreground/70">{copy.consent}</span>
        </label>

        {hasErrors && (
          <p role="alert" className="font-mono text-xs uppercase tracking-[0.1em] text-red-500">
            {copy.summary}
          </p>
        )}
        {status === "error" && (
          <p role="alert" className="font-mono text-xs uppercase tracking-[0.1em] text-red-500">{errorMsg}</p>
        )}

        <button
          type="submit"
          disabled={status === "loading"}
          className="flex w-full items-center justify-center gap-3 border-2 border-accent bg-transparent px-8 py-4 font-mono text-xs font-bold uppercase tracking-[0.22em] text-accent transition hover:bg-accent hover:text-ink disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "loading" ? copy.sending : copy.submit} <span>→</span>
        </button>
      </form>
    </div>
  );
}

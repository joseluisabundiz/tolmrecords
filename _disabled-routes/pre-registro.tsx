import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";

import { supabase } from "@/integrations/supabase/client";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/pre-registro")({
  head: () => ({
    meta: [
      { title: "Primer Aniversario — Tölm Records ★" },
      {
        name: "description",
        content:
          "Un año de comunidad, tech house y noches inolvidables. 17 de octubre, lugar por anunciar. Regístrate y obtén información y precio preferencial antes que nadie.",
      },
      { property: "og:title", content: "Primer Aniversario — Tölm Records ★" },
      {
        property: "og:description",
        content: "17 de octubre — Lugar: por anunciar. Regístrate antes que nadie.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PreRegistroPage,
});

const schema = z.object({
  nombre: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(255),
  telefono: z.string().trim().max(30).optional(),
  consentimiento: z.literal(true),
});

const COPY = {
  es: {
    eyebrow: "— Pre-registro",
    title: "Primer Aniversario — Tölm Records ★",
    when: "17 de octubre — Lugar: por anunciar",
    leadParagraphs: [
      "Queremos agradecer a cada una de las personas que han formado parte de esta gran comunidad. Ha sido todo un viaje sonoro y de muchas noches inigualables.",
      "Para este primer aniversario hemos decidido dar un paso gigantesco: contamos con un artista firmado en Paradise Ibiza, cuyos tracks han sido supporteados por Marco Carola, The Martinez Brothers, Jamie Jones, Seth Troxler, Hot Since 82, Loco Dice, ANOTR, Vintage Culture, Waff, Lexlay, Joey Daniel y Harvy Valencia, por nombrar algunos.",
      "Es una fecha que llevamos meses trabajando, cuidando cada uno de los detalles: desde la curaduría sonora, una decoración inmersiva, el lugar, y esos detalles que nos caracterizan como Tölm.",
      "Es una noche dedicada a nuestra comunidad, al tech house y a todos los pioneros de este género dentro de esta ciudad, y por todo lo construido en este año inolvidable gracias a ustedes.",
    ],
    closing: "Gracias por formar parte de TÖLM.",
    tagline: "nothing can be us. ★",
    ctaNote: "Regístrate y obtén información y precio preferencial antes que nadie.",
    nombre: "Nombre completo",
    email: "Correo electrónico",
    telefono: "Teléfono / WhatsApp (opcional)",
    consent: "Acepto recibir comunicaciones de Tölm Records y he leído el",
    privacy: "Aviso de Privacidad",
    submit: "Pre-registrarme",
    sending: "Enviando…",
    okTitle: "¡Listo!",
    okBody: "Te avisamos por correo con toda la info.",
    dupe: "Ese correo ya está pre-registrado. Nos vemos el 17 de octubre.",
    invalid: "Revisa tus datos: nombre, correo válido y aceptar el aviso.",
    error: "No pudimos guardar tu registro. Inténtalo de nuevo.",
    back: "Volver al inicio",
  },
  en: {
    eyebrow: "— Pre-registration",
    title: "First Anniversary — Tölm Records ★",
    when: "October 17 — Venue: to be announced",
    leadParagraphs: [
      "We want to thank every single person who has been part of this incredible community. It's been a sonic journey full of unforgettable nights.",
      "For this first anniversary we've decided to take a huge step: we have an artist signed to Paradise Ibiza, whose tracks have been supported by Marco Carola, The Martinez Brothers, Jamie Jones, Seth Troxler, Hot Since 82, Loco Dice, ANOTR, Vintage Culture, Waff, Lexlay, Joey Daniel and Harvy Valencia, to name a few.",
      "This is a date we've been working on for months, taking care of every detail: from the sound curation, an immersive decor, the venue, and the little things that make us Tölm.",
      "This is a night dedicated to our community, to tech house, and to every pioneer of this genre in this city — and to everything we've built this unforgettable year thanks to you.",
    ],
    closing: "Thank you for being part of TÖLM.",
    tagline: "nothing can be us. ★",
    ctaNote: "Register now and get info and preferential pricing before anyone else.",
    nombre: "Full name",
    email: "Email",
    telefono: "Phone / WhatsApp (optional)",
    consent: "I agree to receive communications from Tölm Records and I have read the",
    privacy: "Privacy Notice",
    submit: "Pre-register",
    sending: "Sending…",
    okTitle: "Done!",
    okBody: "We'll email you with all the info.",
    dupe: "That email is already pre-registered. See you on October 17.",
    invalid: "Check your details: name, a valid email and accept the notice.",
    error: "We couldn't save your registration. Please try again.",
    back: "Back to home",
  },
} as const;

function PreRegistroPage() {
  const { lang } = useI18n();
  const c = COPY[lang];

  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [consentimiento, setConsentimiento] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    const parsed = schema.safeParse({
      nombre,
      email,
      telefono: telefono.trim() === "" ? undefined : telefono,
      consentimiento,
    });
    if (!parsed.success) {
      setError(c.invalid);
      return;
    }

    setStatus("sending");
    const { error: dbError } = await supabase.from("preregistros_aniversario").insert({
      nombre: parsed.data.nombre,
      email: parsed.data.email.toLowerCase(),
      telefono: parsed.data.telefono ?? null,
      consentimiento: true,
    });

    if (dbError) {
      setStatus("idle");
      setError(dbError.code === "23505" ? c.dupe : c.error);
      return;
    }
    setStatus("done");
  }

  const field =
    "w-full border-2 border-foreground/25 bg-transparent px-4 py-3 font-mono text-sm text-foreground outline-none transition placeholder:text-foreground/40 focus:border-accent";

  return (
    <main className="grain min-h-screen bg-background text-foreground">
      <section className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-14 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-[minmax(0,1.08fr)_minmax(380px,0.92fr)] lg:gap-20">
        <div className="min-w-0">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent">{c.eyebrow}</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl leading-[0.96] tracking-normal sm:text-5xl md:text-6xl">{c.title}</h1>
          <p className="mt-6 inline-flex max-w-full flex-wrap border-2 border-accent bg-accent px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink sm:text-xs">
            {c.when}
          </p>

          <div className="mt-8 max-w-2xl space-y-4 text-[15px] leading-7 text-foreground/80 md:text-base md:leading-7">
            {c.leadParagraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-10 max-w-2xl border-l-2 border-accent/60 pl-5">
            <p className="font-mono text-sm uppercase tracking-[0.15em] text-foreground/90">{c.closing}</p>
            <p className="mt-3 font-display text-3xl leading-none tracking-normal text-accent sm:text-4xl">{c.tagline}</p>
          </div>

          <Link
            to="/"
            className="mt-10 inline-block border-b-2 border-foreground/40 pb-1 font-mono text-xs uppercase tracking-[0.2em] text-foreground/70 hover:border-accent hover:text-accent"
          >
            {c.back}
          </Link>
        </div>

        <div className="mx-auto w-full max-w-[520px] lg:sticky lg:top-48">
          {status === "done" ? (
            <div className="border-2 border-accent bg-accent/10 p-8">
              <p className="font-display text-4xl tracking-tight text-accent">{c.okTitle}</p>
              <p className="mt-3 text-base text-foreground/85">{c.okBody}</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-5 border-2 border-accent/60 bg-background/85 p-5 shadow-2xl backdrop-blur sm:p-8">
              <p className="border-b border-foreground/20 pb-5 font-mono text-sm leading-6 text-foreground/85">{c.ctaNote}</p>
              <div>
                <label htmlFor="nombre" className="font-mono text-[11px] uppercase tracking-[0.2em] text-foreground/60">
                  {c.nombre}
                </label>
                <input
                  id="nombre"
                  className={`mt-2 ${field}`}
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  maxLength={100}
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="font-mono text-[11px] uppercase tracking-[0.2em] text-foreground/60">
                  {c.email}
                </label>
                <input
                  id="email"
                  type="email"
                  className={`mt-2 ${field}`}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  maxLength={255}
                  required
                />
              </div>
              <div>
                <label htmlFor="telefono" className="font-mono text-[11px] uppercase tracking-[0.2em] text-foreground/60">
                  {c.telefono}
                </label>
                <input
                  id="telefono"
                  type="tel"
                  className={`mt-2 ${field}`}
                  value={telefono}
                  onChange={(e) => setTelefono(e.target.value)}
                  maxLength={30}
                />
              </div>

              <label className="flex items-start gap-3 text-sm text-foreground/75">
                <input
                  type="checkbox"
                  checked={consentimiento}
                  onChange={(e) => setConsentimiento(e.target.checked)}
                  className="mt-1 h-4 w-4 shrink-0 accent-[var(--color-accent)]"
                />
                <span>
                  {c.consent}{" "}
                  <Link to="/aviso-privacidad" className="text-accent underline underline-offset-4">
                    {c.privacy}
                  </Link>
                  .
                </span>
              </label>

              {error && (
                <p role="alert" className="border-l-2 border-destructive pl-3 font-mono text-xs text-destructive">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full border-2 border-accent bg-accent px-6 py-4 font-mono text-xs uppercase tracking-[0.22em] text-ink transition hover:bg-transparent hover:text-accent disabled:opacity-60"
              >
                {status === "sending" ? c.sending : c.submit}
              </button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}

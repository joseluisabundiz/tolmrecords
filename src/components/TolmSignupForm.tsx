import { useState } from "react";

import { useI18n } from "@/lib/i18n";
import { supabase } from "@/integrations/supabase/client";

/**
 * General Tölm Records lead-capture form (not tied to a single event):
 * visitors leave their full name, email and phone to get preferential
 * info — new releases, shows, pre-sales — before anyone else. Writes
 * straight into the `preregistros_aniversario` table in Supabase
 * (insert-only RLS policy open to anon), no server function needed.
 * Name + last name are collected as two fields but stored combined in
 * the single `nombre` column the table already has.
 */
export function TolmSignupForm() {
  const { lang } = useI18n();
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [consentimiento, setConsentimiento] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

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
    },
  }[lang];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "loading") return;
    setStatus("loading");
    setErrorMsg("");

    const fullName = `${nombre.trim()} ${apellido.trim()}`.trim();

    const { error } = await supabase.from("preregistros_aniversario").insert({
      nombre: fullName,
      email: email.trim(),
      telefono: telefono.trim(),
      consentimiento,
    });

    if (error) {
      if (error.code === "23505") {
        setStatus("success");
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

  return (
    <div className="border-2 border-accent/60 px-6 py-8 sm:px-10">
      <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-accent motion-safe:animate-pulse">
        {copy.eyebrow}
      </p>
      <h2 className="mt-2 font-display text-3xl leading-none tracking-normal sm:text-4xl">{copy.title}</h2>
      <p className="mt-3 max-w-xl text-sm leading-6 text-foreground/70">{copy.desc}</p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/60">{copy.name}</span>
            <input
              type="text"
              required
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              className="mt-1.5 w-full border-2 border-foreground/30 bg-transparent px-3 py-2.5 text-sm text-foreground outline-none transition focus:border-accent"
            />
          </label>
          <label className="block">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/60">{copy.lastName}</span>
            <input
              type="text"
              required
              value={apellido}
              onChange={(e) => setApellido(e.target.value)}
              className="mt-1.5 w-full border-2 border-foreground/30 bg-transparent px-3 py-2.5 text-sm text-foreground outline-none transition focus:border-accent"
            />
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/60">{copy.email}</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 w-full border-2 border-foreground/30 bg-transparent px-3 py-2.5 text-sm text-foreground outline-none transition focus:border-accent"
            />
          </label>
          <label className="block">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/60">{copy.phone}</span>
            <input
              type="tel"
              required
              value={telefono}
              onChange={(e) => setTelefono(e.target.value)}
              className="mt-1.5 w-full border-2 border-foreground/30 bg-transparent px-3 py-2.5 text-sm text-foreground outline-none transition focus:border-accent"
            />
          </label>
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

        {status === "error" && (
          <p className="font-mono text-xs uppercase tracking-[0.1em] text-red-500">{errorMsg}</p>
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

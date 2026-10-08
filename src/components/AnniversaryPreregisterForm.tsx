import { useState } from "react";

import { useI18n } from "@/lib/i18n";
import { supabase } from "@/integrations/supabase/client";

/**
 * Lead-capture form for the 1st anniversary: visitors leave their name,
 * email, and (optionally) phone to get preferential/early info about the
 * event (lineup updates, ticket tiers, etc). Writes straight into the
 * `preregistros_aniversario` table in Supabase (insert-only RLS policy
 * open to anon), no server function needed.
 */
export function AnniversaryPreregisterForm() {
  const { lang } = useI18n();
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [consentimiento, setConsentimiento] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const copy = {
    es: {
      eyebrow: "★ Acceso preferencial ★",
      title: "Regístrate",
      desc: "Déjanos tus datos y recibe información preferencial del First Anniversary: line-up, boletos y sorpresas antes que nadie.",
      name: "Nombre",
      email: "Correo electrónico",
      phone: "Teléfono (opcional)",
      consent: "Acepto recibir información de Tölm Records por correo o WhatsApp.",
      submit: "Quiero información preferencial",
      sending: "Enviando…",
      success: "¡Listo! Ya estás registrado. Te contactaremos pronto con información preferencial.",
      error: "Algo salió mal. Intenta de nuevo en un momento.",
      duplicate: "Ese correo ya está registrado — ¡ya estás en la lista!",
    },
    en: {
      eyebrow: "★ Preferential access ★",
      title: "Sign up",
      desc: "Leave your info and get preferential First Anniversary updates: line-up, tickets and surprises before anyone else.",
      name: "Name",
      email: "Email",
      phone: "Phone (optional)",
      consent: "I agree to receive info from Tölm Records by email or WhatsApp.",
      submit: "Get preferential info",
      sending: "Sending…",
      success: "Done! You're registered. We'll reach out soon with preferential info.",
      error: "Something went wrong. Please try again in a moment.",
      duplicate: "That email is already registered — you're already on the list!",
    },
  }[lang];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "loading") return;
    setStatus("loading");
    setErrorMsg("");

    const { error } = await supabase.from("preregistros_aniversario").insert({
      nombre: nombre.trim(),
      email: email.trim(),
      telefono: telefono.trim() || null,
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
      <div className="mt-14 max-w-2xl border-2 border-accent bg-accent/10 px-6 py-8 text-center sm:px-10">
        <p className="font-display text-2xl text-accent sm:text-3xl">★</p>
        <p className="mt-2 font-mono text-sm uppercase tracking-[0.12em] text-foreground/90">{copy.success}</p>
      </div>
    );
  }

  return (
    <div className="mt-14 max-w-2xl border-2 border-accent/60 px-6 py-8 sm:px-10">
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
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/60">{copy.email}</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 w-full border-2 border-foreground/30 bg-transparent px-3 py-2.5 text-sm text-foreground outline-none transition focus:border-accent"
            />
          </label>
        </div>

        <label className="block">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/60">{copy.phone}</span>
          <input
            type="tel"
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
            className="mt-1.5 w-full border-2 border-foreground/30 bg-transparent px-3 py-2.5 text-sm text-foreground outline-none transition focus:border-accent"
          />
        </label>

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
          className="inline-flex w-fit items-center gap-3 border-2 border-accent bg-accent px-8 py-4 font-mono text-xs font-bold uppercase tracking-[0.22em] text-ink transition hover:bg-transparent hover:text-accent disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "loading" ? copy.sending : copy.submit} <span>→</span>
        </button>
      </form>
    </div>
  );
}

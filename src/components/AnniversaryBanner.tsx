import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { useI18n } from "@/lib/i18n";

/**
 * Bold, attention-grabbing callout for the 1st anniversary, meant to sit at
 * the top of pages (showcases, etc.) above the regular content — distinct
 * from the thin EventTicker in the header. Links to the /primer-aniversario
 * announcement page, which carries the flyer and the direct Boletomóvil CTA.
 */
export function AnniversaryBanner() {
  const { lang } = useI18n();
  // Disappears once clicked, so the visitor sees they were redirected.
  // In-memory only: it comes back on the next full page load.
  const [dismissed, setDismissed] = useState(false);

  const copy = {
    es: {
      eyebrow: "★ Aniversario disponible ★",
      title: "First Anniversary — Tölm Records",
      desc: "17 de octubre · Tito Club · Carbajal (Paradise Ibiza), Oskr, Origel, André & Rêves y Tropikos.",
      cta: "Ver evento y boletos",
    },
    en: {
      eyebrow: "★ Anniversary available ★",
      title: "First Anniversary — Tölm Records",
      desc: "October 17 · Tito Club · Carbajal (Paradise Ibiza), Oskr, Origel, André & Rêves and Tropikos.",
      cta: "See event & tickets",
    },
  }[lang];

  if (dismissed) return null;

  return (
    <Link
      to="/primer-aniversario"
      onClick={() => setDismissed(true)}
      className="group relative block overflow-hidden border-y-4 border-accent bg-ink text-cream motion-safe:animate-[anivGlow_3s_ease-in-out_infinite]"
    >
      <video
        src="/media/aniversario/flyer-reel.mp4"
        poster="/media/aniversario/flyer.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25 blur-sm transition group-hover:opacity-35"
      />
      <div className="relative mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-5 px-6 py-8 md:flex-row md:items-center md:py-10">
        <div>
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-accent motion-safe:animate-pulse">
            {copy.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl leading-[0.95] tracking-tight md:text-5xl">
            {copy.title}
          </h2>
          <p className="mt-3 max-w-xl font-mono text-xs uppercase tracking-[0.12em] text-cream/75 md:text-sm">
            {copy.desc}
          </p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-2 border-2 border-accent bg-accent px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-ink transition group-hover:bg-transparent group-hover:text-accent">
          {copy.cta} <span>→</span>
        </span>
      </div>
    </Link>
  );
}

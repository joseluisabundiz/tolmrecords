import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";

const SESSION_KEY = "tolm_prereg_prompt_seen";

export function PreregistrationPrompt() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const { lang } = useI18n();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (pathname === "/pre-registro") return;

    try {
      if (sessionStorage.getItem(SESSION_KEY)) return;
    } catch {
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(true);
      try {
        sessionStorage.setItem(SESSION_KEY, "true");
      } catch {}
    }, 5000);

    return () => window.clearTimeout(timer);
  }, [pathname]);

  if (!visible) return null;

  return (
    <aside
      role="dialog"
      aria-modal="false"
      aria-labelledby="prereg-prompt-title"
      className="fixed inset-x-3 bottom-3 z-[140] border-2 border-accent bg-background p-5 text-foreground shadow-2xl motion-safe:animate-[preregPromptIn_400ms_ease-out] sm:inset-x-auto sm:bottom-6 sm:left-6 sm:w-[390px]"
    >
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={() => setVisible(false)}
        aria-label={lang === "en" ? "Close pre-registration notice" : "Cerrar aviso de pre-registro"}
        className="absolute right-3 top-3 h-8 w-8 rounded-none border border-foreground/30 font-mono text-sm text-foreground hover:border-accent hover:bg-transparent hover:text-accent"
      >
        ×
      </Button>
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
        {lang === "en" ? "October 17 · First anniversary" : "17 de octubre · Primer aniversario"}
      </p>
      <h2 id="prereg-prompt-title" className="mt-2 max-w-[280px] font-display text-3xl leading-none">
        {lang === "en" ? "Pre-registration is now open" : "Pre-registro ya disponible"}
      </h2>
      <p className="mt-3 max-w-[310px] text-sm text-foreground/75">
        {lang === "en"
          ? "Get the line-up, updates and preferential pricing before anyone else."
          : "Recibe el line-up, las novedades y el precio preferencial antes que nadie."}
      </p>
      <Button asChild className="mt-5 h-auto w-full rounded-none border-2 border-accent bg-accent py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink hover:bg-transparent hover:text-accent">
        <Link to="/pre-registro" onClick={() => setVisible(false)}>
          {lang === "en" ? "Register now →" : "Registrarme ahora →"}
        </Link>
      </Button>
    </aside>
  );
}
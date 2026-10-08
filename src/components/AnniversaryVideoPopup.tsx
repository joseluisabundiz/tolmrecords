import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useRouterState } from "@tanstack/react-router";

import { useI18n } from "@/lib/i18n";

const SESSION_KEY = "tolm_anniversary_video_seen";
const BOLETOMOVIL_URL = "https://boletomovil.com/evento/tolm-records-first-anniversary-2026-10-17";

/**
 * Appears automatically once a visitor has spent 5+ seconds on the site:
 * a vertical video (IMG_3660, re-encoded to web-friendly H.264 mp4) in a
 * centered modal. Clicking the video itself opens the Boletomóvil ticket
 * page in a new tab; a small close button dismisses without navigating.
 * Shown once per browser session (sessionStorage), and never on the
 * /pre-registro page itself (the visitor is already looking at the event).
 */
export function AnniversaryVideoPopup() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const { lang } = useI18n();
  const [visible, setVisible] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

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

  useEffect(() => {
    if (!visible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setVisible(false);
    };
    window.addEventListener("keydown", onKey);

    const { body } = document;
    const scrollY = window.scrollY;
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      body.style.position = "";
      body.style.top = "";
      body.style.left = "";
      body.style.right = "";
      body.style.overflow = "";
      window.scrollTo(0, scrollY);
    };
  }, [visible]);

  if (!visible) return null;

  const goToTickets = () => {
    window.open(BOLETOMOVIL_URL, "_blank", "noopener,noreferrer");
    setVisible(false);
  };

  const modal = (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="anniversary-video-title"
      className="fixed inset-0 z-[200] flex items-center justify-center bg-ink/90 p-4 backdrop-blur-sm animate-fade-in"
      onClick={() => setVisible(false)}
    >
      <div
        className="relative w-full max-w-[380px]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label={lang === "en" ? "Close" : "Cerrar"}
          onClick={() => setVisible(false)}
          className="absolute -top-11 right-0 z-10 h-9 w-9 border-2 border-accent bg-ink font-mono text-accent hover:bg-accent hover:text-ink"
        >
          ✕
        </button>

        <button
          type="button"
          onClick={goToTickets}
          aria-label={lang === "en" ? "Open tickets on Boletomóvil" : "Abrir boletos en Boletomóvil"}
          className="group relative block w-full overflow-hidden border-4 border-accent bg-ink shadow-[0_0_60px_rgba(0,0,0,0.6)]"
          style={{ aspectRatio: 9 / 16 }}
        >
          <video
            src="/media/aniversario/popup-anniversary.mp4"
            autoPlay
            muted
            loop
            playsInline
            className="h-full w-full object-cover"
          />
          <span className="pointer-events-none absolute inset-x-0 top-0 bg-accent px-3 py-1.5 text-center font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-ink">
            ★ First Anniversary · 17.10.26 ★
          </span>
          <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-ink/85 px-3 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-accent transition group-hover:bg-accent group-hover:text-ink">
            <span id="anniversary-video-title">
              {lang === "en" ? "Get your tickets" : "Consigue tus boletos"}
            </span>
            <span>→</span>
          </span>
        </button>
      </div>
    </div>
  );

  return mounted ? createPortal(modal, document.body) : null;
}

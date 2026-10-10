import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useRouterState } from "@tanstack/react-router";

import { useI18n } from "@/lib/i18n";

const SEEN_KEY = "tolm_aniv_popup_seen";
const BOLETOMOVIL_URL = "https://boletomovil.com/evento/tolm-records-first-anniversary-2026-10-17";

/**
 * Appears automatically once a visitor has spent 5+ seconds on the site:
 * a vertical video (IMG_3660, re-encoded to web-friendly H.264 mp4) in a
 * centered modal. Loops continuously until the visitor closes it with the
 * close button (it never dismisses itself), and clicking the video opens the Boletomóvil ticket page in
 * a new tab. Shown once per visit (sessionStorage, so repeat visitors see it
 * on every new visit), and never on the /primer-aniversario page
 * itself (the visitor is already looking at the event).
 */
export function AnniversaryVideoPopup() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const { lang } = useI18n();
  const [visible, setVisible] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [muted, setMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (pathname === "/primer-aniversario") return;

    // Once per visit: shown to every new visit (new tab/session — repeat
    // visitors included), but not again on each page change within the same
    // visit once it has been shown.
    try {
      if (sessionStorage.getItem(SEEN_KEY)) return;
    } catch {
      /* storage unavailable: fall through and show it */
    }

    const timer = window.setTimeout(() => {
      try {
        sessionStorage.setItem(SEEN_KEY, "1");
      } catch {
        /* ignore */
      }
      setVisible(true);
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

  // Try to autoplay WITH sound. Most browsers block unmuted autoplay that
  // isn't triggered by a direct user gesture (and this popup opens on a
  // 5s timer, not a click), so we attempt unmuted first and silently fall
  // back to muted + a visible unmute button if the browser rejects it —
  // rather than muting unconditionally and losing audio everywhere it
  // would've been allowed (e.g. after the visitor already interacted).
  useEffect(() => {
    if (!visible) return;
    const v = videoRef.current;
    if (!v) return;
    v.muted = false;
    const playPromise = v.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        setMuted(true);
        v.muted = true;
        v.play().catch(() => {});
      });
    }
  }, [visible]);

  if (!visible) return null;

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const v = videoRef.current;
    if (!v) return;
    const next = !v.muted;
    v.muted = next;
    setMuted(next);
    if (!next) v.play().catch(() => {});
  };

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

        <div
          role="button"
          tabIndex={0}
          onClick={goToTickets}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") goToTickets();
          }}
          aria-label={lang === "en" ? "Open tickets on Boletomóvil" : "Abrir boletos en Boletomóvil"}
          className="group relative block w-full cursor-pointer overflow-hidden border-4 border-accent bg-ink shadow-[0_0_60px_rgba(0,0,0,0.6)]"
          style={{ aspectRatio: 9 / 16 }}
        >
          <video
            ref={videoRef}
            src="/media/aniversario/popup-anniversary.mp4"
            autoPlay
            playsInline
            loop
            className="h-full w-full object-cover"
          />
          <span className="pointer-events-none absolute inset-x-0 top-0 bg-accent px-3 py-1.5 text-center font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-ink">
            ★ First Anniversary · 17.10.26 ★
          </span>
          <button
            type="button"
            onClick={toggleMute}
            aria-label={
              muted
                ? lang === "en" ? "Unmute" : "Activar sonido"
                : lang === "en" ? "Mute" : "Silenciar"
            }
            className="absolute right-2 top-9 z-10 flex h-8 w-8 items-center justify-center border-2 border-accent bg-ink/80 text-accent hover:bg-accent hover:text-ink"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter" aria-hidden>
              <path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor" />
              {muted ? (
                <path d="M16 9l5 6M21 9l-5 6" />
              ) : (
                <path d="M16 9a4 4 0 010 6M19 6a8 8 0 010 12" />
              )}
            </svg>
          </button>
          <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-ink/85 px-3 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-accent transition group-hover:bg-accent group-hover:text-ink">
            <span id="anniversary-video-title" className="flex items-center gap-2">
              <span
                aria-hidden
                className="inline-block h-5 bg-current"
                style={{
                  aspectRatio: 68 / 54,
                  WebkitMaskImage: "url(/logos/brands/boletomovil.svg)",
                  maskImage: "url(/logos/brands/boletomovil.svg)",
                  WebkitMaskRepeat: "no-repeat",
                  maskRepeat: "no-repeat",
                  WebkitMaskPosition: "center",
                  maskPosition: "center",
                  WebkitMaskSize: "contain",
                  maskSize: "contain",
                }}
              />
              {lang === "en" ? "Get your tickets" : "Consigue tus boletos"}
            </span>
            <span>→</span>
          </span>
        </div>
      </div>
    </div>
  );

  return mounted ? createPortal(modal, document.body) : null;
}

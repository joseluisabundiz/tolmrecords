import { useEffect, useState } from "react";
import introMascot from "@/assets/intro-mascot.png.asset.json";

const KEY = "tolm_intro_seen_v1";

export function IntroScreen() {
  const [state, setState] = useState<"hidden" | "showing" | "leaving">("hidden");

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      if (sessionStorage.getItem(KEY)) return;
    } catch {}
    setState("showing");
    document.body.style.overflow = "hidden";
    const t1 = setTimeout(() => setState("leaving"), 2800);
    const t2 = setTimeout(() => {
      setState("hidden");
      document.body.style.overflow = "";
      try { sessionStorage.setItem(KEY, "1"); } catch {}
    }, 3600);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (state === "hidden") return;
    const skip = () => {
      setState("leaving");
      setTimeout(() => {
        setState("hidden");
        document.body.style.overflow = "";
        try { sessionStorage.setItem(KEY, "1"); } catch {}
      }, 500);
    };
    window.addEventListener("wheel", skip, { passive: true, once: true });
    window.addEventListener("touchstart", skip, { passive: true, once: true });
    window.addEventListener("click", skip, { once: true });
    return () => {
      window.removeEventListener("wheel", skip);
      window.removeEventListener("touchstart", skip);
      window.removeEventListener("click", skip);
    };
  }, [state]);

  if (state === "hidden") return null;

  return (
    <div
      aria-hidden
      className={`fixed inset-0 z-[300] flex items-center justify-center bg-ink transition-all duration-700 ${
        state === "leaving" ? "opacity-0 scale-110" : "opacity-100 scale-100"
      }`}
    >
      {/* radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(153,255,51,0.18),transparent_60%)]" />
      {/* mascot */}
      <div className="relative flex flex-col items-center gap-8">
        <div
          className="intro-mascot h-48 w-48 md:h-64 md:w-64"
          style={{
            backgroundColor: "var(--flame)",
            WebkitMaskImage: `url(${introMascot.url})`,
            maskImage: `url(${introMascot.url})`,
            WebkitMaskRepeat: "no-repeat",
            maskRepeat: "no-repeat",
            WebkitMaskPosition: "center",
            maskPosition: "center",
            WebkitMaskSize: "contain",
            maskSize: "contain",
            filter: "drop-shadow(0 0 30px rgba(153,255,51,0.6))",
          }}
        />
        <div className="flex flex-col items-center gap-2 opacity-0 animate-[fade-in_0.6s_ease-out_0.6s_forwards]">
          <p className="font-display text-3xl tracking-tight text-cream md:text-5xl">TÖLM RECORDS</p>
          <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-accent">Est. 2025 · Guadalajara</p>
        </div>
        <p className="absolute -bottom-16 font-mono text-[10px] uppercase tracking-[0.3em] text-cream/40 opacity-0 animate-[fade-in_0.5s_ease-out_1.6s_forwards]">
          click · scroll to skip
        </p>
      </div>
      <style>{`
        .intro-mascot {
          animation: intro-in 0.9s cubic-bezier(0.2, 0.9, 0.2, 1) both, intro-pulse 2s ease-in-out 0.9s infinite;
        }
        @keyframes intro-in {
          0% { opacity: 0; transform: scale(0.6) rotate(-8deg); filter: blur(12px); }
          60% { opacity: 1; filter: blur(0); }
          100% { opacity: 1; transform: scale(1) rotate(0deg); }
        }
        @keyframes intro-pulse {
          0%,100% { transform: scale(1); }
          50% { transform: scale(1.04); }
        }
      `}</style>
    </div>
  );
}
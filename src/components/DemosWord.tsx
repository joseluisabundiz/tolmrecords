import { useEffect, useRef, useState } from "react";

const EFFECTS = ["eq", "magnet", "vinyl", "fill", "marquee", "outline"] as const;
type Effect = (typeof EFFECTS)[number];
const WORD = "DEMOS".split("");
const KEY = "tolm-demos-fx";

/** Giant "DEMOS" title. A different effect each visit (never the same twice in a row). */
export function DemosWord({ tone = "accent" }: { tone?: "accent" | "ink" }) {
  const color = tone === "ink" ? "var(--ink)" : "var(--accent)";
  const [fx, setFx] = useState<Effect | null>(null);
  const letters = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let last = "";
    try {
      last = localStorage.getItem(KEY) ?? "";
    } catch {}
    const pool = EFFECTS.filter((e) => e !== last);
    const pick = pool[Math.floor(Math.random() * pool.length)];
    try {
      localStorage.setItem(KEY, pick);
    } catch {}
    setFx(pick);
  }, []);

  useEffect(() => {
    if (fx !== "eq" && fx !== "magnet" && fx !== "vinyl") return;
    const els = () => letters.current.filter(Boolean) as HTMLSpanElement[];
    let raf = 0;
    let rot = 0;
    let prev = performance.now();
    let mx = -1e4;
    let my = -1e4;
    let lastMove = -1e9;
    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      lastMove = performance.now();
    };
    if (fx === "magnet") window.addEventListener("pointermove", onMove, { passive: true });

    const tick = (now: number) => {
      const t = now / 1000;
      const dt = (now - prev) / 1000;
      prev = now;
      const list = els();
      if (fx === "eq") {
        list.forEach((s, i) => {
          s.style.transformOrigin = "50% 90%";
          s.style.transform = `scaleY(${0.55 + 0.45 * Math.abs(Math.sin(t * 3.2 + i * 1.3))})`;
        });
      } else if (fx === "magnet") {
        const idle = now - lastMove > 2500;
        const w = window.innerWidth;
        const box = list[0]?.parentElement?.getBoundingClientRect();
        const cx = idle ? w / 2 + Math.sin(t * 1.4) * w * 0.38 : mx;
        const cy = idle ? (box ? box.top + box.height / 2 : 300) + Math.cos(t * 2.1) * 60 : my;
        list.forEach((s) => {
          const r = s.getBoundingClientRect();
          const ox = r.x + r.width / 2;
          const oy = r.y + r.height / 2;
          const k = Math.max(0, 1 - Math.hypot(ox - cx, oy - cy) / 380);
          s.style.transform = `scale(${1 + k * 0.4}) skewX(${((cx - ox) / 60) * k}deg)`;
        });
      } else if (fx === "vinyl") {
        rot += (120 + (t % 3.2) * 260) * dt;
        const o = list[3];
        if (o) o.style.transform = `rotate(${rot}deg)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, [fx]);

  const base =
    "font-display leading-[0.82] tracking-[-0.04em] select-none";

  if (fx === "marquee") {
    return (
      <div aria-hidden className="space-y-1 overflow-hidden">
        {[0, 1].map((row) => (
          <div
            key={row}
            className={`flex w-max text-[clamp(4rem,15vw,13rem)] ${base} ${
              row ? "animate-[demos-mr_9s_linear_infinite]" : "animate-[ticker_9s_linear_infinite]"
            }`}
            style={{ color, ...(row ? { color: "transparent", WebkitTextStroke: `4px ${color}` } : {}) }}
          >
            {Array.from({ length: 8 }).map((_, i) => (
              <span key={i} className="pr-[0.3em]">DEMOS ★</span>
            ))}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      aria-hidden
      style={{ color, ["--dw" as string]: color }}
      className={`flex text-[clamp(4.5rem,25vw,26rem)] ${base} ${
        fx === "outline" ? "demos-outline" : fx === "fill" ? "demos-fill" : ""
      }`}
    >
      {WORD.map((c, i) => (
        <span
          key={i}
          ref={(el) => {
            letters.current[i] = el;
          }}
          className="inline-block will-change-transform"
        >
          {c}
        </span>
      ))}
    </div>
  );
}

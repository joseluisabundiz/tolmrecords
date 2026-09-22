import { useEffect, useRef, useState } from "react";
import mainLogo from "@/assets/tolm-main-logo.png.asset.json";
import brandMono from "@/assets/brand-monogram.png.asset.json";
import brandCircles from "@/assets/brand-circles.png.asset.json";
import logoCubo from "@/assets/tolm-logo-cubo.png.asset.json";

const LOGOS = [
  // scale compensates for how much internal transparent padding each source
  // PNG has around its own artwork — without it, the monogram/circles marks
  // (which sit centered in a lot of empty canvas) render far smaller than
  // the wordmark and cube marks, even though the box size is identical.
  { src: mainLogo.url, scale: 1.35 },
  { src: brandMono.url, scale: 2.2 },
  { src: brandCircles.url, scale: 1.15 },
  { src: logoCubo.url, scale: 0.65 },
];

const HOLD_MS = 1300;

type Props = {
  /** Alto del contenedor en px (mobile) */
  height?: number;
  /** Alto del contenedor en px a partir de md */
  heightMd?: number;
  /** Relación ancho/alto del contenedor fijo */
  ratio?: number;
  /** Sombra para legibilidad sobre video/imagen */
  onMedia?: boolean;
  /** "black" fuerza los 4 logos a negro solido (mejor contraste sobre fondos claros). */
  tone?: "brand" | "black";
  className?: string;
  alt?: string;
};

export function AnimatedLogo({
  height = 48,
  heightMd,
  ratio = 3,
  onMedia = false,
  tone = "brand",
  className = "",
  alt = "Tölm Records",
}: Props) {
  const [index, setIndex] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [isMdUp, setIsMdUp] = useState(false);
  // Measured in pixels via ResizeObserver instead of a CSS percentage —
  // a `width: min(Npx, 100%)` depends on the parent having a *definite*
  // width to resolve the percentage against. Several call sites wrap this
  // in a flex container that sizes to fit-content (a centering row, a nav
  // link, etc.), which makes that width indefinite and silently resolves
  // the percentage branch to 0, collapsing the whole logo. Measuring the
  // real available width in JS sidesteps that entirely, regardless of the
  // surrounding layout.
  const wrapRef = useRef<HTMLSpanElement>(null);
  const [availableWidth, setAvailableWidth] = useState<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsMdUp(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = wrapRef.current?.parentElement;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver((entries) => {
      const w = entries[0]?.contentRect.width;
      if (w) setAvailableWidth(w);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % LOGOS.length);
    }, HOLD_MS);
    return () => window.clearInterval(id);
  }, [reduced]);

  const hMd = heightMd ?? height;
  const activeHeight = isMdUp ? hMd : height;
  const targetWidth = activeHeight * ratio;
  const width = availableWidth ? Math.min(targetWidth, availableWidth) : targetWidth;

  return (
    <span
      ref={wrapRef}
      className={`relative inline-block max-w-full shrink-0 align-middle ${className}`}
      style={{
        width: `${width}px`,
        aspectRatio: `${ratio}`,
      }}
    >
      {LOGOS.map(({ src, scale }, i) => (
        <img
          key={src}
          src={src}
          alt={i === 0 ? alt : ""}
          aria-hidden={i !== 0}
          className="absolute inset-0 h-full w-full object-contain transition-opacity duration-[400ms] ease-in-out"
          style={{
            opacity: reduced ? (i === 0 ? 1 : 0) : i === index ? 1 : 0,
            transform: `scale(${scale})`,
            filter:
              tone === "black"
                ? onMedia
                  ? "brightness(0) drop-shadow(0 2px 10px rgba(0,0,0,0.75))"
                  : "brightness(0)"
                : onMedia
                  ? "drop-shadow(0 2px 10px rgba(0,0,0,0.75))"
                  : undefined,
          }}
        />
      ))}
    </span>
  );
}

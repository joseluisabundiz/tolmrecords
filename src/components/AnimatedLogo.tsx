import { useEffect, useState } from "react";
import mainLogo from "@/assets/tolm-main-logo.png.asset.json";
import brandMono from "@/assets/brand-monogram.png.asset.json";
import brandCircles from "@/assets/brand-circles.png.asset.json";
import logoCubo from "@/assets/tolm-logo-cubo.png.asset.json";

const LOGOS = [
  mainLogo.url,
  brandMono.url,
  brandCircles.url,
  logoCubo.url,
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

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % LOGOS.length);
    }, HOLD_MS);
    return () => window.clearInterval(id);
  }, [reduced]);

  const hMd = heightMd ?? height;

  return (
    <span
      className={`relative inline-block shrink-0 align-middle h-[var(--logo-h)] w-[calc(var(--logo-h)*var(--logo-ratio))] md:h-[var(--logo-h-md)] md:w-[calc(var(--logo-h-md)*var(--logo-ratio))] ${className}`}
      style={
        {
          "--logo-h": `${height}px`,
          "--logo-h-md": `${hMd}px`,
          "--logo-ratio": ratio,
        } as React.CSSProperties
      }
    >
      {LOGOS.map((src, i) => (
        <img
          key={src}
          src={src}
          alt={i === 0 ? alt : ""}
          aria-hidden={i !== 0}
          className="absolute inset-0 h-full w-full object-contain transition-opacity duration-[400ms] ease-in-out"
          style={{
            opacity: reduced ? (i === 0 ? 1 : 0) : i === index ? 1 : 0,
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

import { useEffect, useRef } from "react";
import introMascot from "@/assets/intro-mascot.png.asset.json";

export function TolmCursor() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const el = ref.current;
    if (!el) return;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let tx = x;
    let ty = y;
    let rot = 0;
    let raf = 0;

    const onMove = (e: MouseEvent) => { tx = e.clientX; ty = e.clientY; };
    const onDown = () => el.classList.add("cursor-active");
    const onUp = () => el.classList.remove("cursor-active");

    const tick = () => {
      x += (tx - x) * 0.2;
      y += (ty - y) * 0.2;
      rot += 1.2;
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) rotate(${rot}deg)`;
      raf = requestAnimationFrame(tick);
    };

    document.documentElement.classList.add("has-tolm-cursor");
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-tolm-cursor");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[9999] hidden h-20 w-20 items-center justify-center md:flex"
      style={{ willChange: "transform", mixBlendMode: "difference" }}
    >
      <span
        className="cursor-shape relative h-16 w-16"
        style={{
          backgroundColor: "#F56429", // anniversary palette: was "#B6FF3D" (green)
          WebkitMaskImage: `url(${introMascot.url})`,
          maskImage: `url(${introMascot.url})`,
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
          WebkitMaskPosition: "center",
          maskPosition: "center",
          WebkitMaskSize: "contain",
          maskSize: "contain",
        }}
      />
    </div>
  );
}
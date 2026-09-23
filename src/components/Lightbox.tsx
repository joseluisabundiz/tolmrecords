import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

type Props = {
  images: string[];
  alt: string;
  className?: string;
  itemClassName?: string;
};

export function Lightbox({ images, alt, className, itemClassName }: Props) {
  const [i, setI] = useState<number | null>(null);
  const [zoom, setZoom] = useState(1);
  // The modal is rendered via a portal (see below), which needs `document`
  // to exist — guard it so this component still works during SSR.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const isOpen = i !== null;

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setI(null);
      if (e.key === "ArrowRight") setI((v) => (v === null ? v : (v + 1) % images.length));
      if (e.key === "ArrowLeft") setI((v) => (v === null ? v : (v - 1 + images.length) % images.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, images.length]);

  useEffect(() => {
    if (!isOpen) return;
    // Lock scroll WITHOUT letting the page jump: freeze the body in place at
    // its current scroll offset and restore it on close. This effect only
    // depends on `isOpen` (not on which photo is showing) — it used to
    // depend on `i` directly, which meant every next/prev tap inside the
    // modal re-ran this lock/unlock cycle and re-captured "where to return
    // to" from scratch. On a long gallery, by the time you'd paged through
    // to photo 19 that recaptured position had drifted from the actual
    // scroll offset the gallery grid sits at, so closing dropped you
    // somewhere that needed a manual scroll back up to find it again.
    // Locking/restoring exactly once per open makes the return point exact.
    const scrollY = window.scrollY;
    const { body } = document;
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.overflow = "hidden";
    return () => {
      body.style.position = "";
      body.style.top = "";
      body.style.left = "";
      body.style.right = "";
      body.style.overflow = "";
      window.scrollTo(0, scrollY);
    };
  }, [i, images.length]);

  useEffect(() => setZoom(1), [i]);

  const modal = i !== null && (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-ink/95 p-4 animate-fade-in"
      onClick={() => setI(null)}
    >
      <button
        type="button"
        aria-label="Close"
        onClick={() => setI(null)}
        className="absolute right-4 top-4 z-10 h-10 w-10 border border-accent text-accent hover:bg-accent hover:text-ink"
      >
        ✕
      </button>
      {images.length > 1 && (
        <>
          <button
            type="button"
            aria-label="Prev"
            onClick={(e) => { e.stopPropagation(); setI((v) => (v === null ? v : (v - 1 + images.length) % images.length)); }}
            className="absolute left-4 top-1/2 z-10 -translate-y-1/2 h-12 w-12 border border-accent text-accent hover:bg-accent hover:text-ink"
          >←</button>
          <button
            type="button"
            aria-label="Next"
            onClick={(e) => { e.stopPropagation(); setI((v) => (v === null ? v : (v + 1) % images.length)); }}
            className="absolute right-4 top-1/2 z-10 -translate-y-1/2 h-12 w-12 border border-accent text-accent hover:bg-accent hover:text-ink"
          >→</button>
        </>
      )}
      <div
        className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" onClick={() => setZoom((z) => Math.max(1, z - 0.25))} className="border border-accent px-3 py-1 font-mono text-xs text-accent hover:bg-accent hover:text-ink">−</button>
        <span className="border border-accent/40 px-3 py-1 font-mono text-xs text-accent/80">{Math.round(zoom * 100)}%</span>
        <button type="button" onClick={() => setZoom((z) => Math.min(3, z + 0.25))} className="border border-accent px-3 py-1 font-mono text-xs text-accent hover:bg-accent hover:text-ink">+</button>
      </div>
      {i !== null && (
        <img
          src={images[i]}
          alt={`${alt} ${i + 1}`}
          onClick={(e) => e.stopPropagation()}
          style={{ transform: `scale(${zoom})`, transition: "transform 0.2s ease-out" }}
          className="max-h-[85vh] max-w-[90vw] object-contain cursor-zoom-in select-none"
        />
      )}
    </div>
  );

  return (
    <>
      <div className={className ?? "grid grid-cols-2 gap-4 md:grid-cols-3"}>
        {images.map((src, idx) => (
          <button
            key={src + idx}
            type="button"
            onClick={() => setI(idx)}
            className={
              itemClassName ??
              "group relative aspect-[3/4] overflow-hidden border-2 border-accent/40 bg-ink transition hover:border-accent"
            }
          >
            <img
              src={src}
              alt={`${alt} ${idx + 1}`}
              loading="lazy"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
            />
            <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-ink/0 opacity-0 transition group-hover:bg-ink/40 group-hover:opacity-100">
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-accent">Ver +</span>
            </span>
          </button>
        ))}
      </div>

      {/*
        Rendered through a portal straight into <body>: the modal uses
        `position: fixed` to center over the whole viewport, but if ANY
        ancestor between here and <body> has a CSS `transform`, `filter`,
        or `will-change` (hover/scale effects on showcase cards, marquees,
        etc. do this on purpose elsewhere on the site), that ancestor
        becomes the fixed-position containing block instead of the
        viewport — so instead of centering on screen, the modal pins itself
        to wherever that ancestor sits in the page, which is exactly what
        showed up as "it opens pinned near the top" when clicking a photo
        while scrolled down. A portal sidesteps the whole ancestor chain.
      */}
      {mounted && modal ? createPortal(modal, document.body) : null}
    </>
  );
}

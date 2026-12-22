import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";

import { AutoVideo } from "@/components/AutoVideo";

type AutoProps = React.ComponentProps<typeof AutoVideo>;
type Props = Omit<AutoProps, "src" | "loop" | "onEnded"> & {
  /** Clips que se reproducen en secuencia y en bucle. */
  sources: string[];
  /** Clave de localStorage para alternar con cuál clip empieza cada visita. */
  storageKey: string;
};

/**
 * Reproduce varios clips uno tras otro (en bucle). El clip con el que arranca
 * va rotando entre visitas: una vez empieza con el primero, la siguiente con el
 * segundo, y así.
 */
export const AlternatingVideo = forwardRef<HTMLVideoElement, Props>(function AlternatingVideo(
  { sources, storageKey, ...rest },
  ref,
) {
  const inner = useRef<HTMLVideoElement>(null);
  useImperativeHandle(ref, () => inner.current as HTMLVideoElement);
  const [start, setStart] = useState(0);
  const [step, setStep] = useState(0);
  const decided = useRef(false);

  // Después de montar (para no romper la hidratación) decide con qué clip empezar.
  useEffect(() => {
    if (decided.current) return; // StrictMode ejecuta los efectos dos veces en dev
    decided.current = true;
    let next = Math.floor(Math.random() * sources.length);
    try {
      const prev = Number(window.localStorage.getItem(storageKey));
      if (Number.isFinite(prev) && window.localStorage.getItem(storageKey) !== null) {
        next = (prev + 1) % sources.length;
      }
      window.localStorage.setItem(storageKey, String(next));
    } catch {
      /* sin storage: se queda el aleatorio */
    }
    setStart(next);
  }, [sources.length, storageKey]);

  const src = sources[(start + step) % sources.length];

  useEffect(() => {
    const v = inner.current;
    if (!v) return;
    v.muted = true;
    const p = v.play();
    if (p && typeof p.catch === "function") p.catch(() => {});
  }, [src]);

  return (
    <AutoVideo
      ref={inner}
      src={src}
      {...rest}
      onEnded={() => setStep((s) => s + 1)}
    />
  );
});

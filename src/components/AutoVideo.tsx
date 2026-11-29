import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";

type Props = Omit<React.VideoHTMLAttributes<HTMLVideoElement>, "src"> & {
  src: string;
  /** Animated image (WebP/GIF) shown when the browser refuses to autoplay video
   *  (e.g. iOS Low Power Mode). Animated images in <img> are never blocked. */
  fallback?: string;
};

/**
 * <video autoplay muted loop> that swaps itself for an animated image when the
 * browser won't autoplay it.
 */
export const AutoVideo = forwardRef<HTMLVideoElement, Props>(function AutoVideo(
  { src, fallback, poster, onLoadedMetadata, ...rest },
  ref,
) {
  const inner = useRef<HTMLVideoElement>(null);
  useImperativeHandle(ref, () => inner.current as HTMLVideoElement);
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    const v = inner.current;
    if (!v || !fallback || blocked) return;
    let timer: number | undefined;
    const check = () => {
      v.muted = true;
      const p = v.play();
      const fail = () => setBlocked(true);
      if (p && typeof p.then === "function") p.catch(fail);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (v.paused && !v.ended) fail();
      }, 1500);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) check();
      },
      { threshold: 0.15 },
    );
    io.observe(v);
    return () => {
      io.disconnect();
      window.clearTimeout(timer);
    };
  }, [fallback, blocked]);

  if (blocked && fallback) {
    return (
      <img
        src={fallback}
        alt={rest["aria-label"] ?? ""}
        aria-hidden={rest["aria-hidden"]}
        className={rest.className}
        decoding="async"
      />
    );
  }
  return (
    <video
      ref={inner}
      src={src}
      poster={poster}
      onLoadedMetadata={onLoadedMetadata}
      {...rest}
    />
  );
});

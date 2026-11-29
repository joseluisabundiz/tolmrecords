import { useEffect } from "react";

/**
 * Makes every <video autoplay muted> on the page actually start on phones.
 * iOS blocks autoplay in Low Power Mode (and sometimes on first paint), which
 * leaves a play button on top of the video. This:
 *  - plays videos while they're on screen and pauses them off screen (saves
 *    battery/CPU, which also helps scrolling smoothness), and
 *  - if the browser refuses, retries on the first touch/click/key press, which
 *    counts as the user gesture iOS needs.
 */
export function AutoplayVideos() {
  useEffect(() => {
    const visible = new WeakSet<HTMLVideoElement>();
    const seen = new WeakSet<HTMLVideoElement>();

    const tryPlay = (v: HTMLVideoElement) => {
      v.muted = true;
      v.setAttribute("playsinline", "");
      const p = v.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const v = e.target as HTMLVideoElement;
          if (e.isIntersecting) {
            visible.add(v);
            tryPlay(v);
          } else {
            visible.delete(v);
            v.pause();
          }
        }
      },
      { threshold: 0.15 },
    );

    const scan = () => {
      document.querySelectorAll("video").forEach((v) => {
        if (!seen.has(v)) {
          seen.add(v);
          io.observe(v);
        }
      });
    };
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    const onGesture = () => {
      document.querySelectorAll("video").forEach((v) => {
        if (visible.has(v) && v.paused) tryPlay(v);
      });
    };
    const events = ["touchstart", "touchend", "pointerdown", "click", "keydown"] as const;
    events.forEach((ev) => window.addEventListener(ev, onGesture, { passive: true }));

    return () => {
      io.disconnect();
      mo.disconnect();
      events.forEach((ev) => window.removeEventListener(ev, onGesture));
    };
  }, []);

  return null;
}

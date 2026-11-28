/** Animated strip (cropped from the 007 "Tiras" reel) used at the end of the
 * Showcase 007 blocks. */
export function TirasStrip({ className = "" }: { className?: string }) {
  return (
    <div className={`relative h-24 w-full overflow-hidden border-y-2 border-accent bg-ink md:h-32 ${className}`}>
      <video
        src="/media/showcase-007/tiras.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden
        className="absolute left-0 top-1/2 w-full -translate-y-1/2"
      />
    </div>
  );
}

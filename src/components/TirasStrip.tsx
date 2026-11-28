/** Animated strip (cropped from the 007 "Tiras" reel) used at the end of the
 * Showcase 007 blocks. */
export function TirasStrip({ className = "" }: { className?: string }) {
  return (
    <div className={`relative h-36 w-full overflow-hidden border-y-2 border-accent bg-ink sm:h-48 md:h-64 ${className}`}>
      <video
        src="/media/showcase-007/tiras.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover object-[50%_33%]"
      />
    </div>
  );
}

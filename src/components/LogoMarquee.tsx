type LogoItem = {
  src: string;
  alt: string;
  /** Known width/height ratio. Only needed for the masked ("ink") variant,
   * since a CSS-masked div can't auto-size from the image's own intrinsic
   * ratio the way a plain <img> does. */
  ratio?: number;
};

type Props = {
  logos: LogoItem[];
  label: string;
  /** "accent" = brand-green band with ink logos. "ink" = black band with light logos (for contrast). */
  variant: "accent" | "ink";
  /** Seconds it takes ONE logo to cross the strip. Lower = faster.
   * Total loop duration scales with the logo count, so pace stays the same
   * (and stays smooth) no matter how many logos are passed in. */
  secondsPerLogo?: number;
};

// How many times a short logo set repeats within a single track so the strip
// always reads as full, even with as few as 3 logos.
const MIN_LOGOS_PER_TRACK = 8;

/**
 * Infinite horizontal marquee of partner/club logos, in the same spirit as the
 * EventTicker used on /pre-registro: two identical tracks side by side,
 * animated with the shared `ticker` keyframe (translateX 0 -> -50%) so the
 * loop is seamless regardless of how many logos are passed in.
 */
export function LogoMarquee({ logos, label, variant, secondsPerLogo = 3.2 }: Props) {
  const isAccent = variant === "accent";
  const sectionBg = isAccent ? "bg-accent" : "bg-ink";
  const labelColor = isAccent ? "text-ink/70" : "text-accent/70";
  // Brands: solid ink logos on the green band. Clubs: solid accent-green
  // logos on the black band, recolored via CSS mask (a filter can't turn a
  // black silhouette into an arbitrary hue, but a mask + background-color
  // can, and it stays pixel-exact to the site's real accent green).
  const imgTreatment = "brightness-0 opacity-90 transition duration-300 group-hover:opacity-100";
  const maskTreatment = "bg-accent opacity-90 transition duration-300 group-hover:opacity-100";

  const repeatCount = Math.max(1, Math.ceil(MIN_LOGOS_PER_TRACK / logos.length));
  const trackLogos = Array.from({ length: repeatCount }, () => logos).flat();
  // Duration scales with how many logos actually appear in one track (after
  // filling), so the time each logo spends on screen stays the same
  // regardless of the source list length or how many times it's repeated —
  // no accidental speed-up on short lists, no accidental slow crawl on long ones.
  const duration = trackLogos.length * secondsPerLogo;

  const renderTrack = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden}>
      {trackLogos.map((logo, idx) =>
        isAccent ? (
          <div
            key={`${hidden ? "b" : "a"}-${logo.alt}-${idx}`}
            className="group mx-8 flex shrink-0 items-center md:mx-12"
          >
            <img
              src={logo.src}
              alt={hidden ? "" : logo.alt}
              loading="eager"
              decoding="async"
              draggable={false}
              style={logo.ratio ? { aspectRatio: logo.ratio } : undefined}
              className={`pointer-events-none h-20 w-auto select-none object-contain md:h-28 lg:h-32 ${imgTreatment}`}
            />
          </div>
        ) : (
          <div
            key={`${hidden ? "b" : "a"}-${logo.alt}-${idx}`}
            className="group mx-8 flex shrink-0 items-center md:mx-12"
          >
            <div
              role="img"
              aria-label={hidden ? undefined : logo.alt}
              className={`h-20 md:h-28 lg:h-32 ${maskTreatment}`}
              style={{
                aspectRatio: logo.ratio ?? 1,
                WebkitMaskImage: `url(${logo.src})`,
                maskImage: `url(${logo.src})`,
                WebkitMaskRepeat: "no-repeat",
                maskRepeat: "no-repeat",
                WebkitMaskPosition: "center",
                maskPosition: "center",
                WebkitMaskSize: "contain",
                maskSize: "contain",
              }}
            />
          </div>
        ),
      )}
    </div>
  );

  return (
    <section className={`group/marquee ${sectionBg} overflow-hidden py-10 md:py-14`}>
      <p
        className={`mx-auto mb-6 max-w-[1400px] px-6 text-center font-mono text-[11px] uppercase tracking-[0.25em] ${labelColor}`}
      >
        {label}
      </p>
      <div
        className="flex w-max animate-ticker will-change-transform group-hover/marquee:[animation-play-state:paused]"
        style={{ animationDuration: `${duration}s` }}
      >
        {renderTrack(false)}
        {renderTrack(true)}
      </div>
    </section>
  );
}

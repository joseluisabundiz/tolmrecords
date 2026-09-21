type LogoItem = {
  src: string;
  alt: string;
};

type Props = {
  logos: LogoItem[];
  label: string;
  /** "accent" = brand-green band with ink logos. "ink" = black band with light logos (for contrast). */
  variant: "accent" | "ink";
  /** seconds for one full loop; lower = faster */
  duration?: number;
};

/**
 * Infinite horizontal marquee of partner/club logos, in the same spirit as the
 * EventTicker used on /pre-registro: two identical tracks side by side,
 * animated with the shared `ticker` keyframe (translateX 0 -> -50%) so the
 * loop is seamless regardless of how many logos are passed in.
 */
export function LogoMarquee({ logos, label, variant, duration = 34 }: Props) {
  const isAccent = variant === "accent";
  const sectionBg = isAccent ? "bg-accent" : "bg-ink";
  const borderColor = isAccent ? "border-ink" : "border-accent";
  const labelColor = isAccent ? "text-ink/70" : "text-accent/70";
  // Render every logo in solid ink (on the green band) or solid cream (on the
  // black band) so mixed-source logos read as one cohesive, monochrome set.
  const logoTreatment = isAccent
    ? "brightness-0 opacity-90 group-hover:opacity-100"
    : "brightness-0 invert opacity-80 group-hover:opacity-100";

  const renderTrack = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden}>
      {logos.map((logo, idx) => (
        <div key={`${hidden ? "b" : "a"}-${logo.alt}-${idx}`} className="group mx-9 flex shrink-0 items-center md:mx-14">
          <img
            src={logo.src}
            alt={hidden ? "" : logo.alt}
            loading="lazy"
            className={`h-14 w-auto object-contain transition duration-300 md:h-20 lg:h-24 ${logoTreatment}`}
          />
        </div>
      ))}
    </div>
  );

  return (
    <section className={`${sectionBg} overflow-hidden border-y-2 ${borderColor} py-10 md:py-14`}>
      <p
        className={`mx-auto mb-6 max-w-[1400px] px-6 text-center font-mono text-[11px] uppercase tracking-[0.25em] md:text-left ${labelColor}`}
      >
        {label}
      </p>
      <div
        className="flex w-max animate-ticker motion-reduce:animate-none"
        style={{ animationDuration: `${duration}s` }}
      >
        {renderTrack(false)}
        {renderTrack(true)}
      </div>
    </section>
  );
}

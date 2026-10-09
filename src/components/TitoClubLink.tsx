import { useI18n } from "@/lib/i18n";

export const TITO_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent("Tito Club, Chapultepec Sur 67, Guadalajara, Jalisco");

const LOGO_SRC = "/logos/clubs/tito-club.png";

/** Tito Club logo (recolored via CSS mask) as a link to the venue on Google Maps. */
export function TitoClubLink({ className = "" }: { className?: string }) {
  const { lang } = useI18n();
  return (
    <a
      href={TITO_MAPS_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={lang === "en" ? "Tito Club — open location in Google Maps" : "Tito Club — abrir ubicación en Google Maps"}
      className={`group inline-flex items-center gap-4 border-2 border-accent/60 px-4 py-3 text-accent transition hover:border-accent hover:bg-accent hover:text-ink ${className}`}
    >
      <span
        role="img"
        aria-hidden
        className="h-14 shrink-0 bg-current md:h-16"
        style={{
          aspectRatio: 1,
          WebkitMaskImage: `url(${LOGO_SRC})`,
          maskImage: `url(${LOGO_SRC})`,
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
          WebkitMaskPosition: "center",
          maskPosition: "center",
          WebkitMaskSize: "contain",
          maskSize: "contain",
        }}
      />
      <span className="flex flex-col gap-1 font-mono text-[10px] uppercase tracking-[0.18em] sm:text-xs">
        <span className="font-bold">Tito Club · Chapultepec Sur 67</span>
        <span className="opacity-80">{lang === "en" ? "How to get there →" : "Cómo llegar →"}</span>
      </span>
    </a>
  );
}

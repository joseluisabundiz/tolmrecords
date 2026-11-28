import raLogo from "@/assets/ra-logo.png.asset.json";
import { useI18n } from "@/lib/i18n";

export const RA_EVENT_URL = "https://es.ra.co/events/2595989";

/** Resident Advisor link for the Showcase 007 event page. */
export function RaEventLink({ className = "" }: { className?: string }) {
  const { lang } = useI18n();
  return (
    <a
      href={RA_EVENT_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={
        lang === "en" ? "Showcase 007 on Resident Advisor" : "Showcase 007 en Resident Advisor"
      }
      className={`inline-flex items-center border-2 border-accent bg-ink/70 px-4 py-2.5 text-accent backdrop-blur-sm transition hover:bg-accent hover:text-ink ${className}`}
    >
      <span
        role="img"
        aria-hidden
        className="h-8 w-16 bg-current md:h-10 md:w-20"
        style={{
          WebkitMaskImage: `url(${raLogo.url})`,
          maskImage: `url(${raLogo.url})`,
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
          WebkitMaskPosition: "center",
          maskPosition: "center",
          WebkitMaskSize: "contain",
          maskSize: "contain",
        }}
      />
    </a>
  );
}

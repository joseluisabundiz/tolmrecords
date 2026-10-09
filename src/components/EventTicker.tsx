import { useI18n } from "@/lib/i18n";

const BOLETOMOVIL_URL = "https://boletomovil.com/evento/tolm-records-first-anniversary-2026-10-17";

function TickerItem() {
  const { t } = useI18n();
  return (
    <span className="mx-8 inline-flex items-center gap-4 whitespace-nowrap font-mono text-xs font-bold uppercase tracking-[0.2em] md:text-sm">
      <span>{t("ticker.label")}</span>
      <span>·</span>
      <span>{t("ticker.text")}</span>
      <span>·</span>
      <span
        role="img"
        aria-label="Tito Club"
        className="inline-block h-7 bg-current md:h-8"
        style={{
          aspectRatio: 1,
          WebkitMaskImage: "url(/logos/clubs/tito-club.png)",
          maskImage: "url(/logos/clubs/tito-club.png)",
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
          WebkitMaskPosition: "center",
          maskPosition: "center",
          WebkitMaskSize: "contain",
          maskSize: "contain",
        }}
      />
      <span>·</span>
      <span>★</span>
    </span>
  );
}

export function EventTicker() {
  return (
    <a
      href={BOLETOMOVIL_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="First Anniversary — ve los boletos en Boletomóvil"
      className="block overflow-hidden border-b-2 border-ink bg-violet py-3 text-accent transition hover:bg-cream hover:text-ink"
    >
      <div className="flex w-max animate-[ticker_50s_linear_infinite] motion-reduce:animate-none">
        <div className="flex shrink-0">
          {Array.from({ length: 4 }).map((_, i) => (
            <TickerItem key={`a${i}`} />
          ))}
        </div>
        <div className="flex shrink-0" aria-hidden>
          {Array.from({ length: 4 }).map((_, i) => (
            <TickerItem key={`b${i}`} />
          ))}
        </div>
      </div>
    </a>
  );
}

import grooveLogo from "@/assets/groove-selektors.png.asset.json";
import { useI18n } from "@/lib/i18n";

export const NEXT_EVENT_URL = "https://es.ra.co/events/2523992";

function TickerItem() {
  const { lang } = useI18n();
  return (
    <span className="mx-8 inline-flex items-center gap-4 whitespace-nowrap font-mono text-xs uppercase tracking-[0.2em] md:text-sm">
      <span className="font-bold">
        {lang === "en" ? "Next event" : "Próximo evento"}
      </span>
      <span>·</span>
      <span>Sakro — Tito Club</span>
      <span>·</span>
      <span>{lang === "en" ? "Sep 05" : "05 Sep"} · 21:00 – 03:00</span>
      <span>·</span>
      <span>Tropikos + Yañez + Anguiano + Ibid J</span>
      <span>·</span>
      <span className="inline-flex items-center gap-3">
        {lang === "en" ? "In collaboration with" : "En colaboración con"}
        <img
          src={grooveLogo.url}
          alt="Groove Selektors"
          className="h-12 w-auto md:h-16"
        />
      </span>
      <span>·</span>
      <span className="underline underline-offset-2">Tickets</span>
    </span>
  );
}

export function EventTicker() {
  return (
    <a
      href={NEXT_EVENT_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Sakro — Tito Club · Tickets"
      className="group block overflow-hidden border-b-2 border-ink bg-accent py-3 text-ink"
    >
      <div className="flex w-max animate-[ticker_50s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:animate-none">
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

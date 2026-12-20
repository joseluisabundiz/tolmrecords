import { useI18n } from "@/lib/i18n";

const PHRASES = {
  es: ["Gracias por este 2026", "Nos vemos el próximo año", "Nothing can be us", "Tölm Records"],
  en: ["Thank you for 2026", "See you next year", "Nothing can be us", "Tölm Records"],
} as const;

/** Tira deslizante de agradecimiento de fin de año. */
export function ThanksBand() {
  const { lang } = useI18n();
  const phrases = PHRASES[lang] ?? PHRASES.es;
  // Un track con las frases repetidas; dos tracks idénticos = loop sin corte.
  const track = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden}>
      {Array.from({ length: 3 }, (_, r) =>
        phrases.map((p, i) => (
          <span key={`${r}-${i}`} className="flex shrink-0 items-center">
            <span className="font-display text-[clamp(1.5rem,3.4vw,2.6rem)] font-extrabold uppercase leading-none tracking-tight">
              {p}
            </span>
            <span className="mx-6 text-[clamp(1rem,2vw,1.6rem)] md:mx-10" aria-hidden>
              ★
            </span>
          </span>
        )),
      )}
    </div>
  );
  return (
    <div className="overflow-hidden border-y border-ink bg-ink py-3 text-accent md:py-4" role="note" aria-label={phrases[0]}>
      <div className="flex w-max motion-safe:animate-[ticker_38s_linear_infinite]">
        {track(false)}
        {track(true)}
      </div>
    </div>
  );
}

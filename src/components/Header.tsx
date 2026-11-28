import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { AnimatedLogo } from "@/components/AnimatedLogo";
import { useI18n, LangToggle } from "@/lib/i18n";

const NAV_LINKS = [
  { kind: "route", to: "/", key: "nav.home" },
  { kind: "route", to: "/roster", key: "nav.artists" },
  { kind: "route", to: "/showcases", key: "nav.showcases" },
  { kind: "route", to: "/videos", key: "nav.video" },
  { kind: "hash", to: "agenda", key: "nav.agenda" },
  { kind: "hash", to: "nosotros", key: "nav.about" },
  { kind: "hash", to: "contacto", key: "nav.contact" },
] as const;

const CONTACT_EMAIL = "info@tolmrecords.com";

export function Header() {
  const { t, lang } = useI18n();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* Top utility bar — scrolls away; the ticker+nav below stay pinned */}
      <div className="border-b border-foreground/15 bg-background">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground/70">
          <span>{t("top.est")}</span>
          <div className="hidden gap-6 md:flex">
            <span>{t("top.tag")}</span>
            <span>{t("top.collective")}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-accent">{t("top.live")}</span>
            <LangToggle />
          </div>
        </div>
      </div>

      {/* Next-event line + nav, pinned while scrolling. */}
      <div className="sticky top-0 z-50 overflow-x-clip">
        <Link
          to="/showcases"
          hash="007"
          aria-label={
            lang === "en"
              ? "Next event: Showcase 007 at Frester Room"
              : "Próximo evento: Showcase 007 en Frester Room"
          }
          className="block overflow-hidden border-b-2 border-ink bg-accent py-2 text-ink transition hover:bg-cream"
        >
          <div className="flex w-max animate-[ticker_30s_linear_infinite] motion-reduce:animate-none">
            {[0, 1].map((track) => (
              <div key={track} aria-hidden={track === 1} className="flex shrink-0 items-center">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div
                    key={i}
                    className="flex shrink-0 items-center gap-3 px-6 font-mono text-[10px] font-bold uppercase tracking-[0.18em] md:px-10 md:text-xs"
                  >
                    <span>{lang === "en" ? "Next event" : "Próximo evento"}</span>
                    <span aria-hidden>★</span>
                    <span>Showcase 007</span>
                    <span>{lang === "en" ? "at" : "en"}</span>
                    <span
                      role="img"
                      aria-label="Frester Room"
                      className="inline-block h-5 bg-ink md:h-6"
                      style={{
                        aspectRatio: 276 / 447,
                        WebkitMaskImage: "url(/logos/clubs/frester-room.png)",
                        maskImage: "url(/logos/clubs/frester-room.png)",
                        WebkitMaskRepeat: "no-repeat",
                        maskRepeat: "no-repeat",
                        WebkitMaskPosition: "center",
                        maskPosition: "center",
                        WebkitMaskSize: "contain",
                        maskSize: "contain",
                      }}
                    />
                    <span>Frester Room</span>
                    <span aria-hidden>★</span>
                    <span>05 {lang === "en" ? "DEC" : "DIC"}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </Link>
        {/* Nav — three logos aligned */}
        <header className="border-b border-accent/30 bg-background/90 backdrop-blur">
          <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-3 px-4 py-3 md:px-6 md:py-5">
            <Link to="/" className="flex min-w-0 items-center gap-2 md:gap-3">
              <AnimatedLogo height={92} heightMd={130} ratio={2.8} />
            </Link>
            <nav className="hidden gap-8 lg:flex">
              {NAV_LINKS.map((l) =>
                l.kind === "route" ? (
                  <Link
                    key={l.key}
                    to={l.to}
                    className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/80 transition hover:text-accent"
                  >
                    {t(l.key)}
                  </Link>
                ) : (
                  <Link
                    key={l.key}
                    to="/"
                    hash={l.to}
                    className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/80 transition hover:text-accent"
                  >
                    {t(l.key)}
                  </Link>
                ),
              )}
            </nav>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="hidden rounded-full border-2 border-accent bg-accent px-5 py-2.5 font-mono text-xs uppercase tracking-[0.18em] text-ink transition hover:bg-transparent hover:text-accent lg:inline-block"
            >
              {t("nav.write")}
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-label={t("nav.menu")}
              className="inline-flex shrink-0 items-center gap-2 border-2 border-accent px-3 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-accent lg:hidden"
            >
              <span className="flex flex-col gap-[3px]">
                <span
                  className={`block h-[2px] w-4 bg-accent transition ${menuOpen ? "translate-y-[5px] rotate-45" : ""}`}
                />
                <span
                  className={`block h-[2px] w-4 bg-accent transition ${menuOpen ? "opacity-0" : ""}`}
                />
                <span
                  className={`block h-[2px] w-4 bg-accent transition ${menuOpen ? "-translate-y-[5px] -rotate-45" : ""}`}
                />
              </span>
              {t("nav.menu")}
            </button>
          </div>
          {/* Mobile dropdown */}
          <div
            className={`overflow-hidden border-t border-accent/30 bg-background transition-[max-height] duration-300 lg:hidden ${menuOpen ? "max-h-[520px]" : "max-h-0"}`}
          >
            <nav className="mx-auto flex max-w-[1400px] flex-col divide-y divide-foreground/15 px-4">
              {NAV_LINKS.map((l) =>
                l.kind === "route" ? (
                  <Link
                    key={l.key}
                    to={l.to}
                    onClick={() => setMenuOpen(false)}
                    className="py-4 font-mono text-xs uppercase tracking-[0.22em] text-foreground/85 hover:text-accent"
                  >
                    {t(l.key)}
                  </Link>
                ) : (
                  <Link
                    key={l.key}
                    to="/"
                    hash={l.to}
                    onClick={() => setMenuOpen(false)}
                    className="py-4 font-mono text-xs uppercase tracking-[0.22em] text-foreground/85 hover:text-accent"
                  >
                    {t(l.key)}
                  </Link>
                ),
              )}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                onClick={() => setMenuOpen(false)}
                className="my-4 inline-block border-2 border-accent bg-accent px-4 py-3 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-ink"
              >
                {CONTACT_EMAIL}
              </a>
            </nav>
          </div>
        </header>
      </div>
    </>
  );
}

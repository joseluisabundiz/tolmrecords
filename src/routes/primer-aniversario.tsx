import { createFileRoute, Link } from "@tanstack/react-router";

import { useI18n } from "@/lib/i18n";
import { findArtistByLineupName } from "@/lib/artists";

const BOLETOMOVIL_URL = "https://boletomovil.com/evento/tolm-records-first-anniversary-2026-10-17";
const FLYER_SRC = "/media/aniversario/flyer.jpg";
const FLYER_VIDEO_SRC = "/media/aniversario/flyer-reel.mp4";
const ELEFANTE_SRC = "/logos/brands/boletomovil.svg";
const SIC_LOGO_SRC = "/logos/brands/sic.png";
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent("Tito Club, Chapultepec Sur 67, Guadalajara, Jalisco");

export const Route = createFileRoute("/primer-aniversario")({
  head: () => ({
    meta: [
      { title: "First Anniversary — Tölm Records ★" },
      {
        name: "description",
        content:
          "17 de octubre, Tito Club, Guadalajara. Carbajal (Paradise Ibiza), Oskr, Origel, André & Rêves y Tropikos celebran el primer aniversario de Tölm Records. Boletos en Boletomóvil.",
      },
      { property: "og:title", content: "First Anniversary — Tölm Records ★" },
      {
        property: "og:description",
        content: "17.10.26 · 21:00–03:00 hrs · Chapultepec Sur 67, Guadalajara. Boletos en Boletomóvil.",
      },
      { property: "og:image", content: FLYER_SRC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PreRegistroPage,
});

const LINEUP = ["Carbajal", "Oskr", "Origel", "André & Rêves", "Tropikos"];

const COPY = {
  es: {
    eyebrow: "— Primer Aniversario",
    title: "First Anniversary — Tölm Records ★",
    when: "17.10.26 · 21:00 – 03:00 hrs",
    where: "Chapultepec Sur 67, Guadalajara",
    leadParagraphs: [
      "Hace un año empezamos con una idea: crear un espacio para el house y el tech house en Guadalajara. Hoy lo celebramos con quienes lo hicieron posible: ustedes.",
      "Para nuestro primer aniversario damos un paso gigante y recibimos a Carbajal, uno de los máximos referentes del tech house en México y una promesa que ha roto paradigmas al convertirse en el único latino en firmar con Paradise Ibiza.",
      "El 17 de octubre nos vemos en Tito Club con Carbajal, junto a Oskr, Origel, André & Rêves y Tropikos, cerrando este primer año.",
    ],
    closing: "Boletos en Boletomóvil",
    clickHere: "da click aquí",
    support: "Con el apoyo de @sic.clothingbrand",
    tagline: "nothing can be us. ★",
    lineupLabel: "Line-up",
    spotifyLabel: "Escucha a Carbajal",
    cta: "Comprar boletos en Boletomóvil",
    back: "Volver al inicio",
    flyerAlt: "Flyer First Anniversary — Tölm Records, 17 de octubre, Tito Club",
  },
  en: {
    eyebrow: "— First Anniversary",
    title: "First Anniversary — Tölm Records ★",
    when: "10.17.26 · 9:00 PM – 3:00 AM",
    where: "Chapultepec Sur 67, Guadalajara",
    leadParagraphs: [
      "A year ago we started with an idea: build a space for house and tech house in Guadalajara. Today we celebrate it with the people who made it possible: you.",
      "For our first anniversary we're taking a giant step and welcoming Carbajal, one of Mexico's leading tech house names and a rising force who broke paradigms as the only Latino signed to Paradise Ibiza.",
      "On October 17 we'll see you at Tito Club with Carbajal, alongside Oskr, Origel, André & Rêves and Tropikos, closing out this first year.",
    ],
    closing: "Tickets on Boletomóvil",
    clickHere: "tap here",
    support: "Supported by @sic.clothingbrand",
    tagline: "nothing can be us. ★",
    lineupLabel: "Line-up",
    spotifyLabel: "Listen to Carbajal",
    cta: "Get tickets on Boletomóvil",
    back: "Back to home",
    flyerAlt: "First Anniversary flyer — Tölm Records, October 17, Tito Club",
  },
} as const;

function PreRegistroPage() {
  const { lang } = useI18n();
  const c = COPY[lang];

  return (
    <main className="grain min-h-screen bg-background text-foreground">
      <section className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-14 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-[minmax(0,1.08fr)_minmax(380px,0.92fr)] lg:gap-20">
        <div className="order-2 min-w-0 lg:order-1">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent">{c.eyebrow}</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl leading-[0.96] tracking-normal sm:text-5xl md:text-6xl">{c.title}</h1>

          <div className="mt-6 flex flex-wrap gap-2">
            <p className="inline-flex max-w-full flex-wrap border-2 border-accent bg-accent px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink sm:text-xs">
              {c.when}
            </p>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex max-w-full flex-wrap items-center gap-1.5 border-2 border-accent/60 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-accent transition hover:border-accent hover:bg-accent hover:text-ink sm:text-xs"
            >
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" aria-hidden className="shrink-0">
                <path d="M12 22s7-6.5 7-12a7 7 0 10-14 0c0 5.5 7 12 7 12z" />
                <circle cx="12" cy="10" r="2.5" fill="currentColor" />
              </svg>
              {c.where}
            </a>
          </div>

          <div className="mt-8 max-w-2xl space-y-4 text-[15px] leading-7 text-foreground/80 md:text-base md:leading-7">
            {c.leadParagraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-foreground/60">{c.lineupLabel}</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {LINEUP.map((name) => {
                const artist = findArtistByLineupName(name);
                const isCarbajal = name === "Carbajal";
                const itemClass = `border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] transition ${
                  isCarbajal
                    ? "border-accent bg-accent text-ink font-bold"
                    : artist
                      ? "border-accent/60 text-accent hover:bg-accent hover:text-ink"
                      : "border-foreground/30 text-foreground/80"
                }`;
                return (
                  <li key={name}>
                    {artist ? (
                      <Link to="/artistas/$slug" params={{ slug: artist.slug }} className={itemClass}>
                        {name} →
                      </Link>
                    ) : (
                      <span className={itemClass}>{name}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="mt-8 max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-foreground/60">{c.spotifyLabel}</p>
            <div className="mt-3 overflow-hidden border-2 border-accent/60">
              <iframe
                title="Carbajal — Spotify"
                src="https://open.spotify.com/embed/artist/61mjfFMoQlFo402HXyWxsM?utm_source=generator"
                width="100%"
                height="352"
                style={{ display: "block" }}
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
              />
            </div>
          </div>

          <div className="mt-10 max-w-2xl border-l-2 border-accent/60 pl-5">
            <p className="font-display text-3xl leading-none tracking-normal text-accent sm:text-4xl">{c.tagline}</p>
            <p className="mt-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-foreground/60">
              <span
                role="img"
                aria-label="SiC"
                className="h-3.5 w-auto bg-accent"
                style={{
                  aspectRatio: 1248 / 755,
                  WebkitMaskImage: `url(${SIC_LOGO_SRC})`,
                  maskImage: `url(${SIC_LOGO_SRC})`,
                  WebkitMaskRepeat: "no-repeat",
                  maskRepeat: "no-repeat",
                  WebkitMaskPosition: "center",
                  maskPosition: "center",
                  WebkitMaskSize: "contain",
                  maskSize: "contain",
                }}
              />
              {c.support}
            </p>
          </div>

          <div className="mt-8 max-w-2xl">
            <a
              href={BOLETOMOVIL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex w-full items-center justify-center gap-3 border-2 border-accent bg-transparent px-8 py-4 font-mono text-xs font-bold uppercase tracking-[0.22em] text-accent transition hover:bg-accent hover:text-ink"
            >
              <span
                role="img"
                aria-label=""
                aria-hidden
                className="h-6 w-auto bg-accent transition-colors group-hover:bg-ink"
                style={{
                  aspectRatio: 68 / 54,
                  WebkitMaskImage: `url(${ELEFANTE_SRC})`,
                  maskImage: `url(${ELEFANTE_SRC})`,
                  WebkitMaskRepeat: "no-repeat",
                  maskRepeat: "no-repeat",
                  WebkitMaskPosition: "center",
                  maskPosition: "center",
                  WebkitMaskSize: "contain",
                  maskSize: "contain",
                }}
              />
              {c.cta} <span>→</span>
            </a>
          </div>

          <Link
            to="/"
            className="mt-8 block border-b-2 border-foreground/40 pb-1 font-mono text-xs uppercase tracking-[0.2em] text-foreground/70 hover:border-accent hover:text-accent w-fit"
          >
            {c.back}
          </Link>
        </div>

        <div className="order-1 mx-auto w-full max-w-[280px] sm:max-w-[340px] lg:order-2 lg:sticky lg:top-32 lg:max-w-[420px]">
          <a
            href={BOLETOMOVIL_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={c.cta}
            className="group block overflow-hidden border-4 border-accent shadow-2xl transition hover:shadow-[0_0_60px_rgba(0,0,0,0.4)]"
          >
            <video
              src={FLYER_VIDEO_SRC}
              poster={FLYER_SRC}
              aria-label={c.flyerAlt}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              className="w-full"
            />
          </a>
        </div>
      </section>
    </main>
  );
}

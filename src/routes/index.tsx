import { createFileRoute, Link } from "@tanstack/react-router";
import vinylImg from "@/assets/live-dj.jpg.asset.json";
import mainLogo from "@/assets/tolm-main-logo.png.asset.json";
import mascotAsset from "@/assets/tolm-mascot.png.asset.json";
import bgHero from "@/assets/bg-hero-new.jpg.asset.json";
import heroVideo from "@/assets/hero-video.mp4.asset.json";
import manifesto1 from "@/assets/manifesto-1.jpg.asset.json";
import manifesto2 from "@/assets/manifesto-2.jpg.asset.json";
import manifesto3 from "@/assets/manifesto-3.jpg.asset.json";
import brandMono from "@/assets/brand-monogram.png.asset.json";
import brandCircles from "@/assets/brand-circles.png.asset.json";
import { useI18n, LangToggle } from "@/lib/i18n";
import { ARTISTS } from "@/lib/artists";
import { SocialIcons } from "@/components/SocialIcons";
import { IntroScreen } from "@/components/IntroScreen";
import { useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tölm Records" },
      { name: "description", content: "Sello y colectivo independiente enfocado en el tech house emergente en México. Showcases, artistas y comunidad desde Guadalajara." },
      { property: "og:title", content: "Tölm Records" },
      { property: "og:description", content: "Tech house desde Guadalajara. Sello, colectivo y agencia." },
    ],
  }),
  component: Index,
});

const SHOWS = [
  { date: "TBA", cityKey: "tba", venue: "Showcase 007", status: "soon", href: null as string | null },
  { date: "TBA", cityKey: "tba", venue: "Showcase 008", status: "soon", href: null as string | null },
  { date: "TBA", cityKey: "tba", venue: "Tölm invita", status: "soon", href: null as string | null },
];

const VIDEOS = [
  { id: "CpaG0M-g-Oc", title: "Castt @ Los Gallos Garden" },
  { id: "Xgmd6Cf8psM", title: "Tropikos B2B OSKR @ Los Gallos Garden" },
  { id: "XxspYrynKvk", title: "Tropikos B2B OSKR B2B Meza B2B Erick V @ Los Gallos Garden" },
  { id: "vDDCt_a6RfI", title: "Redhead @ Tito Club" },
];

const NAV_LINKS = [
  { kind: "route", to: "/roster", key: "nav.artists" },
  { kind: "route", to: "/showcases", key: "nav.showcases" },
  { kind: "hash", to: "#video", key: "nav.video" },
  { kind: "hash", to: "#agenda", key: "nav.agenda" },
  { kind: "hash", to: "#nosotros", key: "nav.about" },
  { kind: "hash", to: "#contacto", key: "nav.contact" },
] as const;

const RELEASES = ["TLM·004", "TLM·003", "TLM·002", "TLM·001"];

const LABEL_SOCIALS = {
  instagram: "https://www.instagram.com/tolmrecords/",
  youtube: "https://www.youtube.com/@T%C3%B6lmRecords",
  ra: "https://es.ra.co/labels/27454",
  email: "info@tolmrecords.com",
};

function Index() {
  const { t } = useI18n();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <IntroScreen />
      <main className="grain min-h-screen bg-background text-foreground">
        {/* Top utility bar */}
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

        {/* Nav — three logos aligned */}
        <header className="sticky top-0 z-50 border-b border-accent/30 bg-background/90 backdrop-blur">
          <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-3 px-4 py-3 md:px-6 md:py-5">
            <a href="#top" className="flex min-w-0 items-center gap-2 md:gap-3">
              <img src={mainLogo.url} alt="Tölm Records" className="h-11 w-auto shrink-0 sm:h-14 md:h-24 lg:h-28" />
              <span className="h-8 w-px shrink-0 bg-accent/40 md:h-16" />
              <img src={brandMono.url} alt="" aria-hidden className="h-9 w-auto shrink-0 sm:h-11 md:h-20" />
              <img src={brandCircles.url} alt="" aria-hidden className="h-10 w-auto shrink-0 sm:h-14 md:h-28" />
            </a>
            <nav className="hidden gap-8 lg:flex">
              {NAV_LINKS.map((l) =>
                l.kind === "route" ? (
                  <Link key={l.key} to={l.to} className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/80 transition hover:text-accent">{t(l.key)}</Link>
                ) : (
                  <a key={l.key} href={l.to} className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/80 transition hover:text-accent">{t(l.key)}</a>
                )
              )}
            </nav>
            <a
              href={`mailto:${LABEL_SOCIALS.email}`}
              className="hidden rounded-full border-2 border-accent bg-accent px-5 py-2.5 font-mono text-xs uppercase tracking-[0.18em] text-ink transition hover:bg-transparent hover:text-accent lg:inline-block"
            >
              {t("nav.contact")}
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-label={t("nav.menu")}
              className="inline-flex shrink-0 items-center gap-2 border-2 border-accent px-3 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-accent lg:hidden"
            >
              <span className="flex flex-col gap-[3px]">
                <span className={`block h-[2px] w-4 bg-accent transition ${menuOpen ? "translate-y-[5px] rotate-45" : ""}`} />
                <span className={`block h-[2px] w-4 bg-accent transition ${menuOpen ? "opacity-0" : ""}`} />
                <span className={`block h-[2px] w-4 bg-accent transition ${menuOpen ? "-translate-y-[5px] -rotate-45" : ""}`} />
              </span>
              {t("nav.menu")}
            </button>
          </div>
          {/* Mobile dropdown */}
          <div className={`overflow-hidden border-t border-accent/30 bg-background transition-[max-height] duration-300 lg:hidden ${menuOpen ? "max-h-[520px]" : "max-h-0"}`}>
            <nav className="mx-auto flex max-w-[1400px] flex-col divide-y divide-foreground/15 px-4">
              {NAV_LINKS.map((l) =>
                l.kind === "route" ? (
                  <Link key={l.key} to={l.to} onClick={() => setMenuOpen(false)} className="py-4 font-mono text-xs uppercase tracking-[0.22em] text-foreground/85 hover:text-accent">{t(l.key)}</Link>
                ) : (
                  <a key={l.key} href={l.to} onClick={() => setMenuOpen(false)} className="py-4 font-mono text-xs uppercase tracking-[0.22em] text-foreground/85 hover:text-accent">{t(l.key)}</a>
                )
              )}
              <a href={`mailto:${LABEL_SOCIALS.email}`} onClick={() => setMenuOpen(false)} className="my-4 inline-block border-2 border-accent bg-accent px-4 py-3 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-ink">
                {LABEL_SOCIALS.email}
              </a>
            </nav>
          </div>
        </header>

        {/* HERO */}
        <section id="top" className="relative overflow-hidden border-b border-foreground/15">
          <img
            src={bgHero.url}
            alt=""
            aria-hidden
            className="pointer-events-none absolute inset-0 hidden h-full w-full object-cover opacity-[0.14] lg:block"
          />
          <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-b from-background/75 via-background/85 to-background lg:block" />
          {/* Hero social — always visible IG shortcut */}
          <a
            href={LABEL_SOCIALS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram Tölm Records"
            className="absolute right-4 top-4 z-20 inline-flex items-center gap-2 border-2 border-accent bg-background/70 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-accent backdrop-blur transition hover:bg-accent hover:text-ink md:right-6 md:top-6 md:px-3 md:py-2 md:text-[11px]"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
            @tolmrecords
          </a>
          <div className="relative mx-auto max-w-[1400px] px-5 pb-14 pt-16 md:px-6 md:pb-16 md:pt-16">
            <div className="w-full">
              <div className="mb-8 flex items-center gap-4">
                <img src={mascotAsset.url} alt="Tölm mascota" className="h-16 w-auto md:h-20" />
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-foreground/70">
                  {t("hero.season")}<br />{t("hero.season2")}
                </p>
              </div>
              <h1 className="w-full break-words font-display text-[11vw] leading-[1.02] tracking-[-0.01em] md:text-[10.5vw] md:leading-[0.9] lg:text-[9.2vw]">
                TÖLM RECORDS<br />
                <span className="text-accent">HOUSE / TECH HOUSE</span><br />
                {t("hero.h1c")} MÉXICO.
              </h1>
              <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                <p className="max-w-xl text-base text-foreground/75 md:text-lg">{t("hero.desc")}</p>
                <a href="#showcases-callout" className="group inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em]">
                  <span className="border-b border-foreground pb-1 transition group-hover:border-accent group-hover:text-accent">
                    {t("hero.cta")}
                  </span>
                  <span className="transition group-hover:translate-x-1 group-hover:text-accent">→</span>
                </a>
              </div>
            </div>

            <div className="mt-12 w-full">
              <div className="relative aspect-[16/9] w-full overflow-hidden border-4 border-accent bg-foreground lg:aspect-[21/9]">
                <video
                  src={heroVideo.url}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-cream">
                  <span>{t("hero.hq")}</span>
                  <span>N 20.67° / W 103.36°</span>
                </div>
                <div className="absolute -right-12 -top-12 hidden h-40 w-40 animate-spin-slow rounded-full border-2 border-dashed border-accent md:block">
                  <div className="flex h-full w-full items-center justify-center">
                    <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-accent">
                      {t("hero.ring")}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Ticker */}
          <div className="relative border-y-4 border-ink bg-accent py-5 text-ink overflow-hidden">
            <div className="flex w-max animate-ticker items-center gap-10 font-display text-3xl uppercase tracking-tight md:text-5xl">
              {Array.from({ length: 2 }).map((_, k) => (
                <div key={k} className="flex items-center gap-10">
                  <span>Tölm Records</span>
                  <img src={mascotAsset.url} alt="" aria-hidden className="h-10 w-auto brightness-0 md:h-14" />
                  <span>House · Tech House</span>
                  <img src={mascotAsset.url} alt="" aria-hidden className="h-10 w-auto brightness-0 md:h-14" />
                  <span>Guadalajara MX</span>
                  <img src={mascotAsset.url} alt="" aria-hidden className="h-10 w-auto brightness-0 md:h-14" />
                  <span>Showcases</span>
                  <img src={mascotAsset.url} alt="" aria-hidden className="h-10 w-auto brightness-0 md:h-14" />
                  <span>Est. 2025</span>
                  <img src={mascotAsset.url} alt="" aria-hidden className="h-10 w-auto brightness-0 md:h-14" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ARTISTAS */}
        <section id="artistas" className="border-b border-foreground/15">
          <div className="mx-auto max-w-[1400px] px-6 py-24">
            <div className="mb-12 flex items-end justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-foreground/60">{t("roster.eyebrow")}</p>
                <h2 className="mt-2 font-display text-5xl tracking-tight md:text-7xl">{t("roster.title")}</h2>
              </div>
              <Link to="/roster" className="hidden font-mono text-xs uppercase tracking-[0.2em] text-foreground/80 hover:text-accent md:block">
                {t("roster.link")}
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-px bg-foreground/15 md:grid-cols-3">
              {ARTISTS.map((a, i) => (
                <Link
                  key={a.slug}
                  to="/artistas/$slug"
                  params={{ slug: a.slug }}
                  className="group relative block bg-background p-6 transition hover:bg-foreground/5"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-foreground">
                    <img
                      src={a.img}
                      alt={a.name}
                      loading="lazy"
                      className="h-full w-full object-cover grayscale transition duration-700 group-hover:grayscale-0 group-hover:scale-[1.03]"
                    />
                    <span className="absolute left-3 top-3 bg-accent px-2 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-ink">
                      0{i + 1}
                    </span>
                  </div>
                  <div className="mt-4 flex items-end justify-between">
                    <div>
                      <h3 className="font-display text-2xl tracking-tight">{a.name}</h3>
                      <p className="mt-1 font-mono text-xs uppercase tracking-[0.18em] text-foreground/60">{a.genre}</p>
                    </div>
                    <span className="font-mono text-xs text-foreground/60 transition group-hover:text-accent">→</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* LANZAMIENTOS */}
        <section id="showcases" className="border-b border-foreground/15 bg-cream text-ink">
          <div className="mx-auto max-w-[1400px] px-6 py-24">
            <div className="mb-12 flex items-end justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-ink/60">{t("rel.eyebrow")}</p>
                <h2 className="mt-2 font-display text-5xl tracking-tight md:text-7xl">
                  {t("rel.title1")} <span className="text-accent bg-ink px-2">{t("rel.title2")}</span>
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
              {RELEASES.map((n) => (
                <article key={n}>
                  <div className="relative aspect-square overflow-hidden bg-ink/5">
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-ink/50">
                      <span className="font-mono text-[10px] uppercase tracking-[0.22em]">{n}</span>
                      <span className="font-display text-2xl tracking-tight">{t("rel.soon")}</span>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-ink/60">
                    <span>{n}</span><span>—</span>
                  </div>
                  <h3 className="mt-1 font-display text-xl tracking-tight">{t("rel.soon")}</h3>
                  <p className="text-sm text-ink/70">Tölm Records</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* NOSOTROS / MANIFIESTO */}
        <section id="nosotros" className="border-b border-foreground/15">
          <div className="mx-auto grid max-w-[1400px] grid-cols-12 gap-6 px-6 py-24">
            <div className="col-span-12 md:col-span-5">
              <div className="sticky top-24 flex flex-col gap-4">
                <div className="aspect-[4/5] w-full overflow-hidden bg-foreground border-4 border-accent">
                  <img src={manifesto1.url} alt="Showcase Tölm en vivo" loading="lazy" className="h-full w-full object-cover" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="aspect-square overflow-hidden bg-foreground border border-accent/40">
                    <img src={manifesto2.url} alt="DJs en cabina Tölm" loading="lazy" className="h-full w-full object-cover" />
                  </div>
                  <div className="aspect-square overflow-hidden bg-foreground border border-accent/40">
                    <img src={manifesto3.url} alt="Pista de baile Tölm" loading="lazy" className="h-full w-full object-cover" />
                  </div>
                </div>
                <div className="hidden aspect-[16/9] overflow-hidden bg-foreground border border-accent/40 md:block">
                  <img src={vinylImg.url} alt="Cabina Tölm en vivo" loading="lazy" className="h-full w-full object-cover" />
                </div>
              </div>
            </div>
            <div className="col-span-12 md:col-span-7 md:pl-8">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-foreground/60">{t("mani.eyebrow")}</p>
              <h2 className="mt-2 font-display text-5xl leading-[0.95] tracking-tight md:text-7xl">
                {t("mani.title")}
              </h2>
              <div className="mt-8 max-w-xl space-y-5 text-base text-foreground/80 md:text-lg">
                <p>{t("mani.p1")}</p>
                <p>{t("mani.p2")}</p>
                <p>{t("mani.p3")}</p>
                <p className="text-accent">{t("mani.p4")}</p>
              </div>

              {/* stats — aligned grid */}
              <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">
                {[
                  ["01", t("mani.year")],
                  ["06", t("mani.showcases")],
                  ["25", t("mani.artists")],
                  ["02", t("mani.cities")],
                ].map(([n, l]) => (
                  <div key={l} className="border-t border-accent/40 pt-3">
                    <dt className="font-display text-5xl leading-none text-accent md:text-6xl">{n}</dt>
                    <dd className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-foreground/70">{l}</dd>
                  </div>
                ))}
              </dl>

              {/* Sub-sections */}
              <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
                <div className="border-l-2 border-accent pl-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">{t("about.mission.t")}</p>
                  <p className="mt-2 text-sm text-foreground/80 md:text-base">{t("about.mission.b")}</p>
                </div>
                <div className="border-l-2 border-accent pl-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">{t("about.vision.t")}</p>
                  <p className="mt-2 text-sm text-foreground/80 md:text-base">{t("about.vision.b")}</p>
                </div>
                <div className="border-l-2 border-accent pl-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">{t("about.values.t")}</p>
                  <ul className="mt-2 space-y-1 text-sm text-foreground/80 md:text-base">
                    <li>— {t("about.values.1")}</li>
                    <li>— {t("about.values.2")}</li>
                    <li>— {t("about.values.3")}</li>
                    <li>— {t("about.values.4")}</li>
                  </ul>
                </div>
                <div className="border-l-2 border-accent pl-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">{t("about.seek.t")}</p>
                  <ul className="mt-2 space-y-1 text-sm text-foreground/80 md:text-base">
                    <li>— {t("about.seek.1")}</li>
                    <li>— {t("about.seek.2")}</li>
                    <li>— {t("about.seek.3")}</li>
                  </ul>
                </div>
                <div className="md:col-span-2 border-l-2 border-accent pl-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">{t("about.diff.t")}</p>
                  <ul className="mt-2 space-y-1 text-sm text-foreground/80 md:text-base">
                    <li>— {t("about.diff.1")}</li>
                    <li>— {t("about.diff.2")}</li>
                    <li>— {t("about.diff.3")}</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* VIDEO */}
        <section id="video" className="border-b border-foreground/15 bg-background">
          <div className="mx-auto max-w-[1400px] px-5 py-20 md:px-6 md:py-24">
            <div className="mb-10 flex flex-col gap-4 md:mb-12 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-foreground/60">{t("vid.eyebrow")}</p>
                <h2 className="mt-2 font-display text-5xl tracking-tight md:text-7xl">{t("vid.title")}</h2>
                <p className="mt-4 max-w-xl text-sm text-foreground/75 md:text-base">{t("vid.desc")}</p>
              </div>
              <a href={LABEL_SOCIALS.youtube} target="_blank" rel="noopener noreferrer" className="font-mono text-xs uppercase tracking-[0.2em] text-accent hover:opacity-80">
                {t("vid.all")}
              </a>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {VIDEOS.map((v) => (
                <a
                  key={v.id}
                  href={`https://www.youtube.com/watch?v=${v.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block border-2 border-accent/40 bg-foreground/5 transition hover:border-accent"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-ink">
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&mute=1&loop=1&playlist=${v.id}&controls=0&modestbranding=1&playsinline=1&rel=0`}
                      title={v.title}
                      allow="autoplay; encrypted-media; picture-in-picture"
                      loading="lazy"
                      className="pointer-events-none absolute inset-0 h-full w-full"
                    />
                    <span className="absolute inset-0 bg-ink/0 transition group-hover:bg-ink/20" />
                    <span className="absolute bottom-3 left-3 bg-accent px-2 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-ink md:text-[10px]">
                      {t("vid.muted")}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4 p-4">
                    <div className="min-w-0">
                      <h3 className="truncate font-display text-lg tracking-tight md:text-2xl">{v.title}</h3>
                      <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/60">Tölm Records</p>
                    </div>
                    <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">{t("vid.watch")} →</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* AGENDA */}
        <section id="agenda" className="border-b border-foreground/15">
          <div className="mx-auto max-w-[1400px] px-6 py-24">
            <div className="mb-10 flex items-end justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-foreground/60">{t("ag.eyebrow")}</p>
                <h2 className="mt-2 font-display text-5xl tracking-tight md:text-7xl">{t("ag.title")}</h2>
              </div>
            </div>

            <ul className="divide-y divide-foreground/20 border-y border-foreground/30">
              {SHOWS.map((s) => {
                const muted = s.status === "soon";
                const cityLabel = s.cityKey === "gdl" ? "Guadalajara" : t("ag.tba");
                const statusLabel = s.status === "info" ? t("ag.info") : t("ag.soon");
                return (
                  <li key={s.date + s.venue} className="group grid grid-cols-12 items-center gap-x-4 gap-y-2 py-5 transition hover:bg-foreground hover:text-background md:py-6">
                    <span className="col-span-4 font-display text-xl tracking-tight md:col-span-2 md:text-3xl pl-2">{s.date}</span>
                    <span className="col-span-8 font-display text-xl tracking-tight md:col-span-3 md:text-3xl">{cityLabel}</span>
                    <span className="col-span-12 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground/70 group-hover:text-background/70 md:col-span-5 md:text-xs">{s.venue}</span>
                    <span className="col-span-12 md:col-span-2 md:pr-2 md:text-right">
                      {s.href ? (
                        <a href={s.href} target="_blank" rel="noopener noreferrer"
                          className="inline-block border border-accent bg-accent px-3 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-ink transition group-hover:bg-cream group-hover:text-ink group-hover:border-cream">
                          {statusLabel}
                        </a>
                      ) : (
                        <span className={`inline-block border px-3 py-2 font-mono text-[11px] uppercase tracking-[0.2em] ${muted ? "border-foreground/30 text-foreground/40 group-hover:border-background/30 group-hover:text-background/40" : "border-accent bg-accent text-ink"}`}>
                          {statusLabel}
                        </span>
                      )}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* CONTACTO / SOCIALS */}
        <section id="contacto" className="relative overflow-hidden bg-accent text-ink">
          <img src={mascotAsset.url} alt="" aria-hidden className="pointer-events-none absolute -bottom-16 -right-16 hidden h-[500px] w-auto brightness-0 opacity-[0.08] md:block" />
          <div className="relative mx-auto grid max-w-[1400px] grid-cols-12 gap-6 px-6 py-24">
            <div className="col-span-12 md:col-span-6">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-ink">— {t("nav.contact")}</p>
              <h2 className="mt-2 font-display text-5xl leading-[0.95] tracking-tight text-ink md:text-7xl">{t("contact.title")}</h2>
              <p className="mt-6 max-w-md text-ink">{t("contact.desc")}</p>
              <a href={`mailto:${LABEL_SOCIALS.email}`} className="mt-6 inline-block border-b-2 border-ink pb-1 font-mono text-sm text-ink hover:opacity-70">
                {LABEL_SOCIALS.email}
              </a>
            </div>
            <div className="col-span-12 md:col-span-6 md:flex md:items-end md:justify-end">
              <SocialIcons socials={LABEL_SOCIALS} variant="dark" />
            </div>
          </div>
        </section>

        {/* SHOWCASES CALLOUT */}
        <section id="showcases-callout" className="relative overflow-hidden border-b border-foreground/15 bg-background">
          <div className="mx-auto grid max-w-[1400px] grid-cols-12 gap-6 px-6 py-24">
            <div className="col-span-12 md:col-span-6">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-foreground/60">{t("sc.watch.eyebrow")}</p>
              <h2 className="mt-2 font-display text-5xl leading-[0.95] tracking-tight md:text-7xl">
                {t("sc.watch.title")}
              </h2>
              <p className="mt-6 max-w-lg text-foreground/80 md:text-lg">{t("sc.watch.desc")}</p>
              <Link to="/showcases" className="mt-8 inline-flex items-center gap-3 border-b-2 border-accent pb-1 font-mono text-xs uppercase tracking-[0.22em] text-accent hover:opacity-80">
                {t("sc.watch.cta")}
              </Link>
            </div>
            <div className="col-span-12 md:col-span-6">
              <div className="grid grid-cols-2 gap-3">
                <div className="aspect-square overflow-hidden border border-accent/40">
                  <img src={manifesto1.url} alt="Showcase 1" loading="lazy" className="h-full w-full object-cover" />
                </div>
                <div className="aspect-square overflow-hidden border border-accent/40 mt-8">
                  <img src={manifesto3.url} alt="Showcase 2" loading="lazy" className="h-full w-full object-cover" />
                </div>
                <div className="aspect-square overflow-hidden border border-accent/40">
                  <img src={manifesto2.url} alt="Showcase 3" loading="lazy" className="h-full w-full object-cover" />
                </div>
                <div className="aspect-square overflow-hidden border border-accent/40 mt-8">
                  <img src={vinylImg.url} alt="Showcase 4" loading="lazy" className="h-full w-full object-cover" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="bg-cream text-ink">
          <div className="mx-auto grid max-w-[1400px] grid-cols-12 gap-6 px-6 py-16">
            <div className="col-span-12 md:col-span-5">
              <a href="#top" className="flex items-center gap-3">
                            <img src={mainLogo.url} alt="Tölm Records" className="h-16 w-auto md:h-20" />
                            <img src={brandMono.url} alt="" aria-hidden className="h-16 w-auto md:h-20" />
                                      <img src={brandCircles.url} alt="" aria-hidden className="h-24 w-auto md:h-28" />
              </a>
              <p className="mt-6 max-w-sm text-sm text-ink/70">{t("ft.about")}</p>
            </div>

            <div className="col-span-6 md:col-span-2">
              <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/60">{t("ft.label")}</h4>
              <ul className="mt-4 space-y-2 font-display text-lg">
                <li><Link to="/roster" className="hover:text-accent">{t("nav.artists")}</Link></li>
                <li><Link to="/showcases" className="hover:text-accent">{t("nav.showcases")}</Link></li>
                <li><a href="#agenda" className="hover:text-accent">{t("nav.agenda")}</a></li>
                <li><a href="#nosotros" className="hover:text-accent">{t("nav.about")}</a></li>
              </ul>
            </div>
            <div className="col-span-6 md:col-span-2">
              <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/60">{t("ft.listen")}</h4>
              <ul className="mt-4 space-y-2 font-display text-lg">
                <li><a href={LABEL_SOCIALS.youtube} target="_blank" rel="noopener noreferrer" className="hover:text-accent">YouTube</a></li>
                <li><a href={LABEL_SOCIALS.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-accent">Instagram</a></li>
                <li><a href={LABEL_SOCIALS.ra} target="_blank" rel="noopener noreferrer" className="hover:text-accent">Resident Advisor</a></li>
              </ul>
            </div>
            <div className="col-span-12 md:col-span-3">
              <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/60">{t("ft.contact")}</h4>
              <ul className="mt-4 space-y-2 text-sm text-ink/80">
                <li>
                  <a href={`mailto:${LABEL_SOCIALS.email}`} className="hover:text-accent">{LABEL_SOCIALS.email}</a>
                </li>
                <li className="pt-3 text-ink">
                  <SocialIcons socials={LABEL_SOCIALS} />
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-ink/15">
            <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-3 px-6 py-5 font-mono text-[11px] uppercase tracking-[0.2em] text-ink/70 md:flex-row md:items-center">
              <span>© {new Date().getFullYear()} Tölm Records — {t("ft.rights")}</span>
              <div className="flex flex-wrap items-center gap-5">
                <Link to="/aviso-privacidad" className="hover:text-accent">{t("ft.privacy")}</Link>
                <span className="text-ink">{t("ft.powered")}</span>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}

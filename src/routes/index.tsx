import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import heroImg from "@/assets/hero-cube.jpg.asset.json";
import vinylImg from "@/assets/live-dj.jpg.asset.json";
import artist1 from "@/assets/tropikos.jpg.asset.json";
import artist2 from "@/assets/oskr.jpg.asset.json";
import artist3 from "@/assets/yanez.jpg.asset.json";
import release1 from "@/assets/release-1.jpg";
import release2 from "@/assets/release-2.jpg";
import release3 from "@/assets/release-3.jpg";
import release4 from "@/assets/release-4.jpg";
import logoAsset from "@/assets/tolm-logo.png.asset.json";
import mascotAsset from "@/assets/tolm-mascot.png.asset.json";
import wordmarkGreenAsset from "@/assets/tolm-wordmark-green.png.asset.json";
import pillAsset from "@/assets/tolm-pill.png.asset.json";
import cursorMascot from "@/assets/cursor-mascot.png.asset.json";
import { useI18n, LangToggle } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tölm Records — Colectivo de House y Tech House en Guadalajara" },
      { name: "description", content: "Tölm Records es un colectivo y sello de música electrónica con sede en Guadalajara. Showcases, talento emergente y sonidos house & tech house." },
      { property: "og:title", content: "Tölm Records" },
      { property: "og:description", content: "House y tech house desde Guadalajara. Showcases, talento emergente y comunidad." },
    ],
  }),
  component: Index,
});

const ARTISTS = [
  { name: "TROPIKOS", genre: "Tech House", img: artist1.url, slug: "tropikos" },
  { name: "OSKR", genre: "Tech House", img: artist2.url, slug: "oskr" },
  { name: "YAÑEZ", genre: "Tech House", img: artist3.url, slug: "yanez" as string | null },
];

const RELEASES = [
  { n: "TLM·004", title: "Hollow Machines EP", artist: "Kael Voss", year: "2026", img: release1 },
  { n: "TLM·003", title: "Red Pine Moon", artist: "Lior Vance", year: "2026", img: release2 },
  { n: "TLM·002", title: "Signal / Noise", artist: "ATL.AS", year: "2025", img: release3 },
  { n: "TLM·001", title: "Pour Over Black", artist: "Nova Saint", year: "2025", img: release4 },
];

const SHOWS = [
  { date: "11 · JUL", cityKey: "gdl", venue: "Tito Club · Showcase 006", status: "info", href: "https://es.ra.co/events/2486342" as string | null },
  { date: "TBA", cityKey: "tba", venue: "Showcase 007", status: "soon", href: null as string | null },
  { date: "TBA", cityKey: "tba", venue: "Showcase 008", status: "soon", href: null as string | null },
  { date: "TBA", cityKey: "tba", venue: "Tölm invita", status: "soon", href: null as string | null },
];

function Index() {
  const { t } = useI18n();
  const cursorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const el = cursorRef.current;
    if (!el) return;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let tx = x;
    let ty = y;
    let rot = 0;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };
    const onDown = () => el.classList.add("cursor-active");
    const onUp = () => el.classList.remove("cursor-active");

    const tick = () => {
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      rot += 1.4;
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) rotate(${rot}deg)`;
      raf = requestAnimationFrame(tick);
    };

    document.documentElement.classList.add("has-tolm-cursor");
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-tolm-cursor");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, []);

  return (
    <main
      className="grain min-h-screen bg-background text-foreground"
    >
      {/* Custom dynamic cursor */}
      <div
        ref={cursorRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] hidden h-14 w-14 items-center justify-center md:flex"
        style={{ willChange: "transform" }}
      >
        <span className="absolute inset-0 rounded-full bg-accent/25 blur-md" />
        <span
          className="cursor-shape relative h-12 w-12 drop-shadow-[0_0_8px_rgba(46,220,120,0.65)]"
          style={{
            backgroundColor: "var(--flame)",
            WebkitMaskImage: `url(${cursorMascot.url})`,
            maskImage: `url(${cursorMascot.url})`,
            WebkitMaskRepeat: "no-repeat",
            maskRepeat: "no-repeat",
            WebkitMaskPosition: "center",
            maskPosition: "center",
            WebkitMaskSize: "contain",
            maskSize: "contain",
          }}
        />
      </div>
      {/* Floating brand mark — top-left corner */}
      <a
        href="#top"
        aria-label="Tölm Records"
        className="fixed left-4 top-4 z-[70] hidden md:block"
      >
        <img
          src={logoAsset.url}
          alt="Tölm Records"
          className="h-16 w-auto drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)] transition hover:scale-105"
        />
      </a>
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

      {/* Nav */}
      <header className="sticky top-0 z-50 border-b border-accent/30 bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5">
          <a href="#top" className="flex items-center gap-4">
            <img src={mascotAsset.url} alt="Tölm mascota" className="h-12 w-auto md:h-14" />
            <img src={wordmarkGreenAsset.url} alt="Tölm Records" className="hidden h-10 w-auto sm:block md:h-12" />
          </a>
          <nav className="hidden gap-8 lg:flex">
            <a href="#artistas" className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/80 transition hover:text-accent">{t("nav.artists")}</a>
            <Link to="/showcases" className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/80 transition hover:text-accent">{t("nav.showcases")}</Link>
            <a href="#agenda" className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/80 transition hover:text-accent">{t("nav.agenda")}</a>
            <a href="#sello" className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/80 transition hover:text-accent">{t("nav.label")}</a>
            <a href="#contacto" className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/80 transition hover:text-accent">{t("nav.contact")}</a>
          </nav>
          <Link
            to="/tienda"
            className="hidden rounded-full border-2 border-accent bg-accent px-5 py-2.5 font-mono text-xs uppercase tracking-[0.18em] text-ink transition hover:bg-transparent hover:text-accent md:inline-block"
          >
            {t("nav.shop")}
          </Link>
        </div>
      </header>

      {/* HERO */}
      <section id="top" className="relative overflow-hidden border-b border-foreground/15">
        {/* watermark mascot */}
        <img
          src={mascotAsset.url}
          alt=""
          aria-hidden
          className="pointer-events-none absolute -right-20 -top-10 hidden h-[680px] w-auto opacity-[0.08] lg:block"
        />
        <div className="relative mx-auto grid max-w-[1400px] grid-cols-12 gap-6 px-6 pb-16 pt-10 md:pt-16">
          <div className="col-span-12 lg:col-span-7">
            <div className="mb-8 flex items-center gap-4">
              <img src={mascotAsset.url} alt="Tölm mascota" className="h-16 w-auto md:h-20" />
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-foreground/70">
                {t("hero.season")}<br />{t("hero.season2")}
              </p>
            </div>
            <h1 className="font-display text-[14vw] leading-[0.85] tracking-tight md:text-[9vw] lg:text-[8.2rem]">
              {t("hero.h1a")}<br />
              <span className="text-accent">{t("hero.h1b")}</span><br />
              {t("hero.h1c")}<br />
              {t("hero.h1d")}
            </h1>
            <div className="mt-8 flex max-w-xl flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <p className="text-base text-foreground/75 md:text-lg">{t("hero.desc")}</p>
              <a href="#showcases" className="group inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em]">
                <span className="border-b border-foreground pb-1 transition group-hover:border-accent group-hover:text-accent">
                  {t("hero.cta")}
                </span>
                <span className="transition group-hover:translate-x-1 group-hover:text-accent">→</span>
              </a>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-5">
            <div className="relative aspect-[16/10] w-full overflow-hidden border-4 border-accent bg-foreground">
              <img
                src={heroImg.url}
                alt="Tölm Records showcase"
                width={1400}
                height={900}
                className="h-full w-full object-cover opacity-90"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-cream">
                <span>{t("hero.hq")}</span>
                <span>N 20.67° / W 103.36°</span>
              </div>
              {/* spinning ring */}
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
            <Link to="/showcases" className="hidden font-mono text-xs uppercase tracking-[0.2em] text-foreground/80 hover:text-accent md:block">
              {t("roster.link")}
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-px bg-foreground/15 md:grid-cols-3">
            {ARTISTS.map((a, i) => (
              a.slug ? (
              <Link key={a.name} to="/artistas/$slug" params={{ slug: a.slug }} className="group relative block bg-background p-6">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-foreground">
                  <img
                    src={a.img}
                    alt={a.name}
                    width={800}
                    height={1000}
                    loading="lazy"
                    className="h-full w-full object-cover grayscale transition duration-700 group-hover:grayscale-0 group-hover:scale-[1.02]"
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
              ) : (
              <div key={a.name} className="group relative block bg-background p-6">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-foreground">
                  <img
                    src={a.img}
                    alt={a.name}
                    width={800}
                    height={1000}
                    loading="lazy"
                    className="h-full w-full object-cover grayscale transition duration-700 group-hover:grayscale-0 group-hover:scale-[1.02]"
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
                  <span className="font-mono text-xs text-foreground/60">—</span>
                </div>
              </div>
              )
            ))}
          </div>
        </div>
      </section>

      {/* SHOWCASES / LANZAMIENTOS */}
      <section id="showcases" className="border-b border-foreground/15 bg-cream text-ink">
        <div className="mx-auto max-w-[1400px] px-6 py-24">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-ink/60">{t("rel.eyebrow")}</p>
              <h2 className="mt-2 font-display text-5xl tracking-tight md:text-7xl">
                {t("rel.title1")} <span className="text-accent bg-ink px-2">{t("rel.title2")}</span>
              </h2>
            </div>
            <a href="#" className="hidden font-mono text-xs uppercase tracking-[0.2em] text-ink/70 hover:text-accent md:block">
              {t("rel.catalog")}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {RELEASES.map((r) => (
              <article key={r.n} className="group">
                <div className="relative aspect-square overflow-hidden bg-ink/10">
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-ink/5 text-ink/50">
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em]">{r.n}</span>
                    <span className="font-display text-2xl tracking-tight">{t("rel.soon")}</span>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-ink/60">
                  <span>{r.n}</span><span>—</span>
                </div>
                <h3 className="mt-1 font-display text-xl leading-tight tracking-tight">{t("rel.soon")}</h3>
                <p className="text-sm text-ink/70">Tölm Records</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SELLO / MANIFIESTO */}
      <section id="sello" className="border-b border-foreground/15">
        <div className="mx-auto grid max-w-[1400px] grid-cols-12 gap-6 px-6 py-24">
          <div className="col-span-12 md:col-span-5">
            <div className="aspect-square w-full overflow-hidden bg-foreground border-4 border-accent">
              <img src={vinylImg.url} alt="Cabina Tölm Records en vivo" width={1024} height={1024} loading="lazy" className="h-full w-full object-cover" />
            </div>
          </div>
          <div className="col-span-12 md:col-span-7 md:pl-8">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-foreground/60">{t("mani.eyebrow")}</p>
            <h2 className="mt-2 font-display text-5xl leading-[0.95] tracking-tight md:text-7xl">
              {t("mani.title")}
            </h2>
            <p className="mt-8 max-w-xl text-lg text-foreground/75">{t("mani.body")}</p>

            <dl className="mt-12 grid grid-cols-2 gap-8 md:grid-cols-4">
              {[
                ["01", t("mani.year")],
                ["06", t("mani.showcases")],
                ["25", t("mani.artists")],
                ["02", t("mani.cities")],
              ].map(([n, l]) => (
                <div key={l} className="border-t border-foreground/30 pt-3">
                  <dt className="font-display text-4xl text-accent md:text-5xl">{n}</dt>
                  <dd className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-foreground/70">{l}</dd>
                </div>
              ))}
            </dl>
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
                <li key={s.date + s.venue} className="group grid grid-cols-12 items-center gap-4 py-6 transition hover:bg-foreground hover:text-background">
                  <span className="col-span-3 font-display text-2xl tracking-tight md:col-span-2 md:text-3xl pl-2">
                    {s.date}
                  </span>
                  <span className="col-span-4 font-display text-2xl tracking-tight md:col-span-3 md:text-3xl">
                    {cityLabel}
                  </span>
                  <span className="col-span-5 font-mono text-xs uppercase tracking-[0.18em] text-foreground/70 group-hover:text-background/70 md:col-span-5">
                    {s.venue}
                  </span>
                  <span className="col-span-12 text-right md:col-span-2 pr-2">
                    {s.href ? (
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block border border-accent bg-accent px-3 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-ink transition group-hover:bg-cream group-hover:text-ink group-hover:border-cream"
                      >
                        {statusLabel}
                      </a>
                    ) : (
                      <span
                        className={`inline-block border px-3 py-2 font-mono text-[11px] uppercase tracking-[0.2em] ${
                          muted
                            ? "border-foreground/30 text-foreground/40 group-hover:border-background/30 group-hover:text-background/40"
                            : "border-accent bg-accent text-ink"
                        }`}
                      >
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

      {/* NEWSLETTER */}
      <section id="contacto" className="relative overflow-hidden bg-accent text-ink">
        <img
          src={mascotAsset.url}
          alt=""
          aria-hidden
          className="pointer-events-none absolute -bottom-16 -right-16 hidden h-[500px] w-auto brightness-0 opacity-[0.08] md:block"
        />
        <div className="relative mx-auto grid max-w-[1400px] grid-cols-12 gap-6 px-6 py-24">
          <div className="col-span-12 md:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-ink/70">{t("nl.eyebrow")}</p>
            <h2 className="mt-2 font-display text-5xl leading-[0.95] tracking-tight md:text-7xl">
              {t("nl.title")}
            </h2>
            <p className="mt-6 max-w-md text-ink/80">{t("nl.desc")}</p>
          </div>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="col-span-12 flex flex-col gap-3 md:col-span-6 md:items-end md:justify-end"
          >
            <div className="flex w-full border border-ink bg-transparent">
              <input
                type="email"
                required
                placeholder={t("nl.email")}
                className="flex-1 bg-transparent px-4 py-4 font-mono text-sm text-ink placeholder:text-ink/50 outline-none"
              />
              <button
                type="submit"
                className="border-l border-ink bg-ink px-6 font-mono text-xs uppercase tracking-[0.22em] text-accent transition hover:bg-cream hover:text-ink"
              >
                {t("nl.submit")}
              </button>
            </div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink/70">{t("nl.privacy")}</p>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-cream text-ink">
        <div className="mx-auto grid max-w-[1400px] grid-cols-12 gap-6 px-6 py-16">
          <div className="col-span-12 md:col-span-5">
            <a href="#top" className="flex items-center gap-3">
              <img src={logoAsset.url} alt="Tölm Records" className="h-20 w-auto md:h-24" />
            </a>
            <p className="mt-6 max-w-sm text-sm text-ink/70">{t("ft.about")}</p>
          </div>

          <div className="col-span-6 md:col-span-2">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/60">{t("ft.label")}</h4>
            <ul className="mt-4 space-y-2 font-display text-lg">
              <li><a href="#artistas" className="hover:text-accent">{t("nav.artists")}</a></li>
              <li><Link to="/showcases" className="hover:text-accent">{t("nav.showcases")}</Link></li>
              <li><a href="#agenda" className="hover:text-accent">{t("nav.agenda")}</a></li>
            </ul>
          </div>
          <div className="col-span-6 md:col-span-2">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/60">{t("ft.listen")}</h4>
            <ul className="mt-4 space-y-2 font-display text-lg">
              <li><a href="#" className="hover:text-accent">Spotify</a></li>
              <li><a href="#" className="hover:text-accent">SoundCloud</a></li>
              <li><a href="#" className="hover:text-accent">Bandcamp</a></li>
            </ul>
          </div>
          <div className="col-span-12 md:col-span-3">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/60">{t("ft.contact")}</h4>
            <ul className="mt-4 space-y-2 text-sm text-ink/80">
              <li>demos@tolmrecords.mx</li>
              <li>booking@tolmrecords.mx</li>
              <li className="flex gap-3 pt-2 font-mono text-xs uppercase tracking-[0.2em]">
                <a href="#" className="hover:text-accent">IG</a>
                <a href="#" className="hover:text-accent">TT</a>
                <a href="#" className="hover:text-accent">SP</a>
                <a href="#" className="hover:text-accent">SC</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-ink/15">
          <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5 font-mono text-[11px] uppercase tracking-[0.2em] text-ink/60">
            <span>© {new Date().getFullYear()} Tölm Records</span>
            <span>{t("ft.madewith")}</span>
          </div>
        </div>
      </footer>
    </main>
  );
}

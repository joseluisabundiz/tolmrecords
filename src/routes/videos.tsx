import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import logoAsset from "@/assets/tolm-main-logo.png.asset.json";
import brandMono from "@/assets/brand-monogram.png.asset.json";
import brandCircles from "@/assets/brand-circles.png.asset.json";
import { LangToggle, useI18n } from "@/lib/i18n";
import { VIDEOS } from "@/lib/videos";

export const Route = createFileRoute("/videos")({
  head: () => ({
    meta: [
      { title: "Videos — Tölm Records" },
      {
        name: "description",
        content:
          "Sets en video de Tölm Records: Tropikos, Yañez, Oskr, Kevin Zaf y más, grabados en showcases y radio desde Guadalajara.",
      },
      { property: "og:title", content: "Videos — Tölm Records" },
      { property: "og:description", content: "Todos los sets en video del sello: showcases, radio y B2B." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://tolmrecords.lovable.app/videos" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://tolmrecords.lovable.app/videos" }],
  }),
  component: VideosPage,
});

function VideosPage() {
  const { t } = useI18n();
  const [active, setActive] = useState<string | null>(null);

  return (
    <main className="grain min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-accent/30 bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-3 px-4 py-3 md:px-6 md:py-5">
          <Link to="/" className="flex min-w-0 items-center gap-2 md:gap-3">
            <img src={logoAsset.url} alt="Tölm Records" className="h-11 w-auto shrink-0 sm:h-14 md:h-20" />
            <span className="h-8 w-px shrink-0 bg-accent/40 md:h-16" />
            <img src={brandMono.url} alt="" aria-hidden className="h-9 w-auto shrink-0 sm:h-11 md:h-16" />
            <img src={brandCircles.url} alt="" aria-hidden className="h-10 w-auto shrink-0 sm:h-14 md:h-20" />
          </Link>
          <div className="flex items-center gap-4">
            <LangToggle />
            <Link to="/roster" className="hidden font-mono text-xs uppercase tracking-[0.2em] text-foreground/80 hover:text-accent md:inline">
              {t("nav.roster")}
            </Link>
            <Link to="/" className="font-mono text-xs uppercase tracking-[0.2em] text-foreground/80 hover:text-accent">
              {t("nav.back")}
            </Link>
          </div>
        </div>
      </header>

      <section className="border-b border-foreground/15">
        <div className="mx-auto max-w-[1400px] px-5 py-16 md:px-6 md:py-24">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-foreground/60">{t("vid.eyebrow")}</p>
          <h1 className="mt-3 font-display text-6xl leading-[0.9] tracking-tight md:text-8xl">
            {t("vid.title")} <span className="text-accent">Tölm</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base text-foreground/75 md:text-lg">{t("vid.page.desc")}</p>
        </div>
      </section>

      <section className="border-b border-foreground/15">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-6 px-5 py-14 md:grid-cols-2 md:px-6 md:py-20">
          {VIDEOS.map((v, i) => (
            <article
              key={v.id}
              className={`border-2 border-accent/40 bg-foreground/5 transition hover:border-accent ${i === 0 ? "md:col-span-2" : ""}`}
            >
              <div className="relative aspect-video w-full overflow-hidden bg-ink">
                {active === v.id ? (
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
                    title={v.title}
                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                    allowFullScreen
                    className="absolute inset-0 h-full w-full"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setActive(v.id)}
                    aria-label={`${t("vid.play")} — ${v.title}`}
                    className="group absolute inset-0 h-full w-full"
                  >
                    <img
                      src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`}
                      alt={v.title}
                      loading={i === 0 ? "eager" : "lazy"}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                    />
                    <span className="absolute inset-0 bg-ink/30 transition group-hover:bg-ink/10" />
                    <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-accent bg-background/80 font-display text-2xl text-accent">
                      ▶
                    </span>
                    {i === 0 && (
                      <span className="absolute left-3 top-3 bg-accent px-2 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-ink">
                        {t("vid.featured")}
                      </span>
                    )}
                  </button>
                )}
              </div>
              <div className="flex items-center justify-between gap-4 p-4">
                <div className="min-w-0">
                  <h2 className="truncate font-display text-lg tracking-tight md:text-2xl">{v.title}</h2>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/60">{v.context}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setActive(v.id)}
                  className="shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-accent hover:opacity-80"
                >
                  {t("vid.play")} →
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-accent text-ink">
        <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-6 px-6 py-16 md:flex-row md:items-center">
          <h2 className="font-display text-4xl leading-tight tracking-tight md:text-6xl">{t("sc.cta.next")}</h2>
          <div className="flex flex-wrap gap-3">
            <a
              href="mailto:info@tolmrecords.com"
              className="rounded-full border-2 border-ink bg-ink px-6 py-3 font-mono text-xs uppercase tracking-[0.2em] text-accent transition hover:bg-transparent hover:text-ink"
            >
              {t("nav.contact")}
            </a>
            <Link
              to="/showcases"
              className="rounded-full border-2 border-ink px-6 py-3 font-mono text-xs uppercase tracking-[0.2em] text-ink transition hover:bg-ink hover:text-accent"
            >
              {t("nav.showcases")}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

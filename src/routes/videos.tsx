import { createFileRoute, Link } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";
import { VIDEOS } from "@/lib/videos";

export const Route = createFileRoute("/videos")({
  head: () => ({
    meta: [
      { title: "Videos — Tölm Records" },
      {
        name: "description",
        content:
          "Sets en video de Tölm Records: Tropikos, Yaňez, Oskr, Kevin Zaf y más, grabados en showcases y radio desde Guadalajara.",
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

  return (
    <main className="grain min-h-screen bg-background text-foreground">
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
            <a
              key={v.id}
              href={`https://www.youtube.com/watch?v=${v.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`border-2 border-accent/40 bg-foreground/5 transition hover:border-accent ${i === 0 ? "md:col-span-2" : ""}`}
            >
              <div className="group relative aspect-video w-full overflow-hidden bg-ink">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&mute=1&loop=1&playlist=${v.id}&controls=0&modestbranding=1&playsinline=1&rel=0`}
                  title={v.title}
                  allow="autoplay; encrypted-media; picture-in-picture"
                  loading={i === 0 ? "eager" : "lazy"}
                  className="pointer-events-none absolute inset-0 h-full w-full"
                />
                <span className="absolute inset-0 bg-ink/0 transition group-hover:bg-ink/20" />
                <span className="absolute bottom-3 left-3 bg-accent px-2 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-ink md:text-[10px]">
                  {t("vid.muted")}
                </span>
                {i === 0 && (
                  <span className="absolute left-3 top-3 bg-accent px-2 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-ink">
                    {t("vid.featured")}
                  </span>
                )}
              </div>
              <div className="flex items-center justify-between gap-4 p-4">
                <div className="min-w-0">
                  <h2 className="truncate font-display text-lg tracking-tight md:text-2xl">{v.title}</h2>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/60">{v.context}</p>
                </div>
                <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                  {t("vid.play")} →
                </span>
              </div>
            </a>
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

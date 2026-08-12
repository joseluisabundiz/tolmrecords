import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import logoAsset from "@/assets/tolm-main-logo.png.asset.json";
import introMascot from "@/assets/intro-mascot.png.asset.json";
import { useI18n, LangToggle } from "@/lib/i18n";
import { ARTIST_MAP } from "@/lib/artists";
import { SocialIcons } from "@/components/SocialIcons";
import { Lightbox } from "@/components/Lightbox";

export const Route = createFileRoute("/artistas/$slug")({
  loader: ({ params }) => {
    const artist = ARTIST_MAP[params.slug];
    if (!artist) throw notFound();
    return { artist };
  },
  head: ({ loaderData }) => {
    const a = loaderData?.artist;
    const title = a ? `${a.name} — Tölm Records` : "Artista — Tölm Records";
    const description = a
      ? `${a.name}, ${a.genre}. Roster de Tölm Records, colectivo y sello de tech house en Guadalajara.`
      : "Roster de Tölm Records.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        ...(a ? [{ property: "og:image", content: a.img }] : []),
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: () => (
    <main className="grain min-h-screen bg-background text-foreground flex items-center justify-center px-6">
      <div className="text-center">
        <h1 className="font-display text-6xl">404</h1>
        <p className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-foreground/70">Artista</p>
        <Link to="/" className="mt-8 inline-block border-2 border-accent px-5 py-2.5 font-mono text-xs uppercase tracking-[0.18em] text-accent hover:bg-accent hover:text-ink">
          ← Volver
        </Link>
      </div>
    </main>
  ),
  errorComponent: ({ error, reset }) => (
    <main className="grain min-h-screen bg-background text-foreground flex items-center justify-center px-6">
      <div className="text-center">
        <h1 className="font-display text-4xl">Error</h1>
        <p className="mt-3 font-mono text-xs text-foreground/70">{error.message}</p>
        <button onClick={reset} className="mt-8 border-2 border-accent px-5 py-2.5 font-mono text-xs uppercase text-accent hover:bg-accent hover:text-ink">Reintentar</button>
      </div>
    </main>
  ),
  component: ArtistPage,
});

function ArtistPage() {
  const { artist } = Route.useLoaderData();
  const { t, lang } = useI18n();
  const bio = artist.bio[lang];

  return (
    <main className="grain min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-accent/30 bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5">
          <Link to="/" className="flex items-center gap-3">
            <span
              className="inline-block h-10 w-10"
              style={{
                backgroundColor: "var(--flame)",
                WebkitMaskImage: `url(${introMascot.url})`,
                maskImage: `url(${introMascot.url})`,
                WebkitMaskRepeat: "no-repeat",
                maskRepeat: "no-repeat",
                WebkitMaskPosition: "center",
                maskPosition: "center",
                WebkitMaskSize: "contain",
                maskSize: "contain",
              }}
            />
            <img src={logoAsset.url} alt="Tölm Records" className="h-10 w-auto md:h-12" />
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
        <div className="mx-auto grid max-w-[1400px] grid-cols-12 gap-6 px-6 py-16 md:py-24">
          <div className="col-span-12 lg:col-span-5">
            <div className="relative">
              <Lightbox
                images={[artist.img]}
                alt={artist.name}
                className="block"
                itemClassName="group relative block aspect-[4/5] w-full overflow-hidden border-4 border-accent bg-foreground"
              />
              <span className="pointer-events-none absolute left-3 top-3 bg-accent px-2 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-ink">
                {t("art.rosterTag")}
              </span>
            </div>

            {artist.gallery.length > 0 && (
              <div className="mt-6">
                <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-foreground/60">{t("art.gallery")}</p>
                <Lightbox
                  images={artist.gallery}
                  alt={artist.name}
                  className="grid grid-cols-2 gap-3"
                />
              </div>
            )}
          </div>

          <div className="col-span-12 lg:col-span-7 lg:pl-6">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-foreground/60">{t("art.eyebrow")}</p>
            <h1 className="mt-3 font-display text-6xl leading-[0.9] tracking-tight md:text-8xl">{artist.name}</h1>
            <p className="mt-4 font-mono text-xs uppercase tracking-[0.22em] text-accent">{artist.genre}</p>

            <div className="mt-6 flex flex-col gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/60">{t("art.follow")}</span>
              <SocialIcons socials={artist.socials} />
            </div>

            <div className="mt-10 space-y-6 text-base leading-relaxed text-foreground/80 md:text-lg">
              {bio.map((p: string, i: number) => <p key={i}>{p}</p>)}
            </div>

            <div className="mt-12 flex flex-wrap gap-3">
              <a
                href="mailto:info@tolmrecords.com"
                className="rounded-full border-2 border-accent bg-accent px-5 py-2.5 font-mono text-xs uppercase tracking-[0.18em] text-ink transition hover:bg-transparent hover:text-accent"
              >
                {t("art.contactCta")}
              </a>
              <Link
                to="/"
                hash="agenda"
                className="rounded-full border-2 border-foreground/40 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.18em] text-foreground/80 transition hover:border-accent hover:text-accent"
              >
                {t("art.agendaCta")}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
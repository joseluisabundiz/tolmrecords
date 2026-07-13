import { createFileRoute, Link } from "@tanstack/react-router";
import logoAsset from "@/assets/tolm-main-logo.png.asset.json";
import introMascot from "@/assets/intro-mascot.png.asset.json";
import { useI18n, LangToggle } from "@/lib/i18n";
import { ARTISTS } from "@/lib/artists";
import { SocialIcons } from "@/components/SocialIcons";

export const Route = createFileRoute("/roster")({
  head: () => ({
    meta: [
      { title: "Roster — Tölm Records" },
      { name: "description", content: "Roster completo de Tölm Records. Tropikos, OSKR y Yañez — tech house desde Guadalajara." },
      { property: "og:title", content: "Roster — Tölm Records" },
      { property: "og:description", content: "Los artistas que dan forma al sonido Tölm." },
    ],
  }),
  component: RosterPage,
});

function RosterPage() {
  const { t } = useI18n();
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
            <Link to="/" className="font-mono text-xs uppercase tracking-[0.2em] text-foreground/80 hover:text-accent">
              {t("nav.back")}
            </Link>
          </div>
        </div>
      </header>

      <section className="border-b border-foreground/15">
        <div className="mx-auto max-w-[1400px] px-6 py-16 md:py-24">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-foreground/60">{t("rp.eyebrow")}</p>
          <h1 className="mt-3 font-display text-6xl leading-[0.9] tracking-tight md:text-8xl">
            {t("rp.title")}
          </h1>
          <p className="mt-6 max-w-2xl text-base text-foreground/75 md:text-lg">{t("rp.desc")}</p>

          <div className="mt-14 grid grid-cols-1 gap-px bg-foreground/15 md:grid-cols-3">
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
                    <h3 className="font-display text-3xl tracking-tight">{a.name}</h3>
                    <p className="mt-1 font-mono text-xs uppercase tracking-[0.18em] text-foreground/60">{a.genre}</p>
                  </div>
                  <span className="font-mono text-xs text-foreground/60 transition group-hover:text-accent">→</span>
                </div>
                <div className="mt-4" onClick={(e) => e.preventDefault()}>
                  <SocialIcons socials={a.socials} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
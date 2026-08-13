import { createFileRoute, Link } from "@tanstack/react-router";
import logoAsset from "@/assets/tolm-main-logo.png.asset.json";
import brandMono from "@/assets/brand-monogram.png.asset.json";
import brandCircles from "@/assets/brand-circles.png.asset.json";
import { useI18n, LangToggle } from "@/lib/i18n";

export const Route = createFileRoute("/aviso-privacidad")({
  head: () => ({
    meta: [
      { title: "Aviso de Privacidad — Tölm Records" },
      { name: "description", content: "Aviso de privacidad de Tölm Records. Uso y protección de datos personales." },
      { property: "og:title", content: "Aviso de Privacidad — Tölm Records" },
      { property: "og:description", content: "Uso y protección de datos personales." },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  const { t } = useI18n();
  const sections = [1, 2, 3, 4, 5, 6] as const;
  return (
    <main className="grain min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-accent/30 bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5">
          <Link to="/" className="flex items-center gap-3">
                      <img src={logoAsset.url} alt="Tölm Records" className="h-16 w-auto md:h-20" />
                      <img src={brandMono.url} alt="" aria-hidden className="hidden h-16 w-auto sm:block md:h-20" />
                      <img src={brandCircles.url} alt="" aria-hidden className="hidden h-16 w-auto sm:block md:h-20" />
          </Link>
          <div className="flex items-center gap-4">
            <LangToggle />
            <Link to="/" className="font-mono text-xs uppercase tracking-[0.2em] text-foreground/80 hover:text-accent">
              {t("nav.back")}
            </Link>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-3xl px-6 py-20 md:py-28">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent">— Tölm Records</p>
        <h1 className="mt-3 font-display text-5xl leading-[0.95] tracking-tight md:text-7xl">{t("pr.title")}</h1>
        <p className="mt-8 text-base text-foreground/80 md:text-lg">{t("pr.intro")}</p>

        <div className="mt-14 space-y-12">
          {sections.map((n) => (
            <div key={n} className="border-l-2 border-accent pl-6">
              <h2 className="font-display text-2xl tracking-tight md:text-3xl">
                <span className="mr-3 font-mono text-sm text-accent">0{n}.</span>
                {t(`pr.s${n}.t`)}
              </h2>
              <p className="mt-4 text-base text-foreground/80 md:text-lg">{t(`pr.s${n}.b`)}</p>
            </div>
          ))}
        </div>

        <p className="mt-16 border-t border-foreground/20 pt-6 font-mono text-xs uppercase tracking-[0.22em] text-foreground/60">
          {t("pr.updated")}
        </p>
      </section>
    </main>
  );
}

import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import tropikosImg from "@/assets/tropikos.jpg.asset.json";
import oskrImg from "@/assets/oskr.jpg.asset.json";
import yanezImg from "@/assets/yanez.jpg.asset.json";
import yanez2Img from "@/assets/yanez-2.jpg.asset.json";
import yanez3Img from "@/assets/yanez-3.jpg.asset.json";
import raLogo from "@/assets/ra-logo.png.asset.json";
import logoAsset from "@/assets/tolm-logo.png.asset.json";
import { useI18n, LangToggle } from "@/lib/i18n";

type Artist = {
  slug: string;
  name: string;
  genre: string;
  img: string;
  bio: string[];
  gallery?: string[];
  socials?: { soundcloud?: string; instagram?: string; ra?: string };
};

const ARTISTS: Record<string, Artist> = {
  tropikos: {
    slug: "tropikos",
    name: "TROPIKOS",
    genre: "House · Tech House",
    img: tropikosImg.url,
    bio: [
      "Tropikos es un dúo de DJs y productores originario de Guadalajara, conformado por José Luis Abundiz (a.k.a ABU) y Oswaldo Silva (a.k.a Walldroo). Se han consolidado como uno de los proyectos emergentes más versátiles y enérgicos dentro de la escena electrónica local.",
      "Su propuesta musical explora principalmente el house y el tech house, incorporando también elementos de deep, tribal y funk house. El resultado es un viaje sonoro impulsado por el groove, lleno de ritmo y energía, que conecta de manera natural con la pista de baile.",
      "En su corta trayectoria, Tropikos se ha presentado en venues clave de Guadalajara como Casa Cobra, Los Gallos Garden, Tito Club, El Rey Mezcalería, Fauno Club, PIMP, Deep Club y Nova, entre otros. También han expandido su presencia a otras ciudades, con presentaciones en Radio Escondido en Ciudad de México, Frester Room en Tepatitlán y Le Music en La Piedad. Además, han colaborado con proyectos como Bip Bip Radio y participado en eventos como Rico Atardecer, una fiesta icónica dentro de la escena.",
      "Su versatilidad los ha llevado también a presentarse en espacios alternativos como Sofy Boom, manteniendo siempre su identidad y una fuerte presencia en el escenario.",
      "Son fundadores de Tölm Records, un sello discográfico independiente, colectivo y agencia de representación enfocado en el house, dedicado a impulsar talento emergente y promover una cultura sonora basada en la autenticidad y el groove. También son residentes del colectivo Fire On Decks, manteniendo una presencia sólida dentro de la escena electrónica local.",
      "Con un crecimiento constante y un sonido cada vez más definido, Tropikos se posiciona como un proyecto que representa la evolución del house en Guadalajara y en la escena emergente mexicana, manteniendo la esencia del género a través de una propuesta fresca, energética y profundamente orientada a la pista de baile.",
    ],
  },
  oskr: {
    slug: "oskr",
    name: "OSKR",
    genre: "Tech House",
    img: oskrImg.url,
    bio: [
      "Oscar Gonzalez a.k.a OSKR es un DJ originario de Guadalajara, Jalisco, cuyo proyecto gira alrededor del tech house, crudo, directo y \"ponchado\" como lo describe él mismo, diseñado para sacudir la pista sin parar. Su sonido se apoya en bajos pesados, grooves marcados y percusiones secas que generan presión constante en la cabina y obligan al cuerpo a moverse. Su propuesta se enfoca en mantener energía constante y una identidad firme en pista, siempre priorizando el impacto directo y la respuesta inmediata del público.",
      "Desde el arranque de su proyecto, OSKR ha dejado claro que su enfoque no es la música de fondo, sino la energía real de club. Sus sets están construidos para crecer de forma progresiva, mantener tensión y liberar impacto en el momento preciso, cuidando la narrativa musical y la respuesta del público en cada transición.",
      "En su primer año dentro de la escena, OSKR se ha enfocado en perfeccionar su técnica y su criterio musical, apostando por un sonido contundente, explosivo y dinámico, funcional para horarios clave. Su tech house \"ponchado\" conecta con quienes buscan ritmos firmes, drops sólidos y una experiencia intensa en la pista de baile.",
      "A medida que su proyecto evoluciona, OSKR continúa desarrollando una identidad cada vez más definida, enfocada en la contundencia del groove y en la construcción de atmósferas que mantienen a la pista en constante movimiento. Su selección musical refleja una curaduría precisa, donde cada track cumple una función específica dentro del viaje sonoro, evitando lo predecible y apostando por mantener frescura sin perder fuerza.",
      "Su visión se centra en consolidarse como un acto sólido dentro del circuito de club, llevando un sonido que responde a sistemas de audio exigentes y espacios donde la energía es el eje principal. Más que seguir tendencias, OSKR busca construir una línea propia dentro del tech house, reforzando su presencia con sets que destacan por su consistencia, intensidad y conexión directa con el público.",
    ],
  },
  yanez: {
    slug: "yanez",
    name: "YAÑEZ",
    genre: "Tech House",
    img: yanezImg.url,
    gallery: [yanez2Img.url, yanez3Img.url],
    socials: {
      soundcloud: "https://soundcloud.com/yanez-o",
      instagram: "https://www.instagram.com/osca_rk_/",
      ra: "https://ra.co",
    },
    bio: [
      "Yaňez es el proyecto de Oscar Yañez, uno de los fundadores de Pandemic Sessions y actual director de Pandemic Group, plataforma que se ha consolidado como un referente dentro de la escena electrónica en Guadalajara gracias a su propuesta curatorial y eventos de alto impacto.",
      "Como artista, Yaňez destaca por su versatilidad y una identidad sonora en constante evolución, explorando principalmente el tech house con influencias que atraviesan distintas corrientes de la música electrónica. Su enfoque va más allá de la pista: cada set es una experiencia cuidadosamente construida, donde la selección musical refleja una curaduría fina, precisa y orientada a generar conexión con la audiencia.",
      "Actualmente forma parte de Tölm Records como DJ residente, consolidándose como una mente creativa dentro del colectivo, aportando valor, experiencia y una visión sólida que fortalece la identidad del proyecto.",
      "Además de su proyecto principal, Oscar desarrolla Celebrexx, su alias alterno enfocado en sonidos más duros y energéticos, con el que ha llevado su propuesta a escenarios como Ciudad de México, Dreamfields y el Museo de los Retratos, así como distintos showcases dentro del circuito underground.",
      "La dualidad entre Yaňez y Celebrexx posiciona a Oscar como un artista completo dentro de la nueva generación, capaz de adaptarse a distintos contextos sin perder identidad, manteniendo siempre una visión clara: construir experiencias sonoras auténticas dentro de la pista.",
    ],
  },
};

export const Route = createFileRoute("/artistas/$slug")({
  loader: ({ params }) => {
    const artist = ARTISTS[params.slug];
    if (!artist) throw notFound();
    return { artist };
  },
  head: ({ loaderData }) => {
    const a = loaderData?.artist;
    const title = a ? `${a.name} — Tölm Records` : "Artista — Tölm Records";
    const description = a
      ? `${a.name}, ${a.genre}. Parte del roster de Tölm Records, colectivo y sello de música electrónica en Guadalajara.`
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
        <p className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-foreground/70">
          Artista no encontrado
        </p>
        <Link
          to="/"
          className="mt-8 inline-block border-2 border-accent px-5 py-2.5 font-mono text-xs uppercase tracking-[0.18em] text-accent hover:bg-accent hover:text-ink"
        >
          Volver al inicio
        </Link>
      </div>
    </main>
  ),
  errorComponent: ({ error, reset }) => (
    <main className="grain min-h-screen bg-background text-foreground flex items-center justify-center px-6">
      <div className="text-center">
        <h1 className="font-display text-4xl">Algo falló</h1>
        <p className="mt-3 font-mono text-xs uppercase tracking-[0.2em] text-foreground/70">
          {error.message}
        </p>
        <button
          onClick={reset}
          className="mt-8 inline-block border-2 border-accent px-5 py-2.5 font-mono text-xs uppercase tracking-[0.18em] text-accent hover:bg-accent hover:text-ink"
        >
          Reintentar
        </button>
      </div>
    </main>
  ),
  component: ArtistPage,
});

function ArtistPage() {
  const { artist } = Route.useLoaderData();
  const { t } = useI18n();

  return (
    <main className="grain min-h-screen bg-background text-foreground">
      {/* Top bar */}
      <header className="sticky top-0 z-50 border-b border-accent/30 bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5">
          <Link to="/" className="flex items-center gap-3">
            <img src={logoAsset.url} alt="Tölm Records" className="h-12 w-auto md:h-14" />
          </Link>
          <div className="flex items-center gap-4">
            <LangToggle />
            <Link
              to="/"
              className="font-mono text-xs uppercase tracking-[0.2em] text-foreground/80 hover:text-accent"
            >
              {t("nav.back")}
            </Link>
          </div>
        </div>
      </header>

      <section className="border-b border-foreground/15">
        <div className="mx-auto grid max-w-[1400px] grid-cols-12 gap-6 px-6 py-16 md:py-24">
          <div className="col-span-12 lg:col-span-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden border-4 border-accent bg-foreground">
              <img
                src={artist.img}
                alt={artist.name}
                className="h-full w-full object-cover"
              />
              <span className="absolute left-3 top-3 bg-accent px-2 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-ink">
                {t("art.rosterTag")}
              </span>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-7 lg:pl-6">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-foreground/60">
              {t("art.eyebrow")}
            </p>
            <h1 className="mt-3 font-display text-6xl leading-[0.9] tracking-tight md:text-8xl">
              {artist.name}
            </h1>
            <p className="mt-4 font-mono text-xs uppercase tracking-[0.22em] text-accent">
              {artist.genre}
            </p>

            {artist.socials && (
              <div className="mt-6 flex items-center gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/60">
                  {t("art.follow")}
                </span>
                <div className="flex items-center gap-2">
                  {artist.socials.soundcloud && (
                    <a
                      href={artist.socials.soundcloud}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="SoundCloud"
                      className="inline-flex h-10 w-10 items-center justify-center border-2 border-accent text-accent transition hover:bg-accent hover:text-ink"
                    >
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden>
                        <path d="M1.5 15.5c0-1.4.5-2.6 1.4-3.5v6.9C2 18 1.5 16.9 1.5 15.5zm2.9-4.4c-.4.2-.7.5-1 .8v7c.3.3.6.6 1 .8v-8.6zm2 8.9V10c-.4.1-.7.2-1 .4v9.3c.3.1.6.2 1 .3zm1-9.6v9.7h1V10.4h-1zm2 .1v9.8h1V10.5c-.3-.1-.7-.1-1 0zm2 0v9.8h1V10.5h-1zm2 .1v9.7h1V10.6h-1zm2 .2v9.5h1V10.8h-1zm2 .3v9.2h1V11.1h-1zm2 .4v8.8h1v-8.8h-1zm2.9-.2c-.4 0-.7 0-1 .2v8.7h1c1.9 0 3.5-1.6 3.5-3.5s-1.6-3.5-3.5-3.5c-.3 0-.7.1-1 .2-.4-1.2-1.6-2.1-3-2.1v.5c1.2 0 2.3.8 2.7 2 .3-.3.7-.5 1.3-.5 1.4 0 2.5 1.1 2.5 2.5s-1.1 2.5-2.5 2.5h-1c0-.3 0-.6-.1-.9-.1-.4-.3-.8-.6-1.1-.3-.3-.7-.6-1.1-.7-.2 0-.5-.1-.8-.1v.5c.3 0 .6.1.8.2 1 .4 1.5 1.5 1.1 2.5-.3.8-1 1.3-1.8 1.4v.4h1.5v.1c.2 0 .3 0 .5-.1z"/>
                      </svg>
                    </a>
                  )}
                  {artist.socials.instagram && (
                    <a
                      href={artist.socials.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                      className="inline-flex h-10 w-10 items-center justify-center border-2 border-accent text-accent transition hover:bg-accent hover:text-ink"
                    >
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                        <rect x="3" y="3" width="18" height="18" rx="5" />
                        <circle cx="12" cy="12" r="4" />
                        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                      </svg>
                    </a>
                  )}
                  {artist.socials.ra && (
                    <a
                      href={artist.socials.ra}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Resident Advisor"
                      className="inline-flex h-10 w-10 items-center justify-center border-2 border-accent transition hover:bg-accent"
                    >
                      <span
                        className="h-4 w-6"
                        style={{
                          backgroundColor: "var(--flame)",
                          WebkitMaskImage: `url(${raLogo.url})`,
                          maskImage: `url(${raLogo.url})`,
                          WebkitMaskRepeat: "no-repeat",
                          maskRepeat: "no-repeat",
                          WebkitMaskPosition: "center",
                          maskPosition: "center",
                          WebkitMaskSize: "contain",
                          maskSize: "contain",
                        }}
                      />
                    </a>
                  )}
                </div>
              </div>
            )}

            <div className="mt-10 space-y-6 text-base leading-relaxed text-foreground/80 md:text-lg">
              {artist.bio.map((p: string, i: number) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="mt-12 flex flex-wrap gap-3">
              <Link
                to="/tienda"
                className="rounded-full border-2 border-accent bg-accent px-5 py-2.5 font-mono text-xs uppercase tracking-[0.18em] text-ink transition hover:bg-transparent hover:text-accent"
              >
                {t("art.shopCta")}
              </Link>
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

      {artist.gallery && artist.gallery.length > 0 && (
        <section className="border-b border-foreground/15">
          <div className="mx-auto max-w-[1400px] px-6 py-16 md:py-24">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-foreground/60">
              {t("art.gallery")}
            </p>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {artist.gallery.map((src: string, i: number) => (
                <div key={i} className="aspect-[3/4] w-full overflow-hidden border-2 border-accent/60 bg-foreground">
                  <img src={src} alt={`${artist.name} — ${i + 1}`} loading="lazy" className="h-full w-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
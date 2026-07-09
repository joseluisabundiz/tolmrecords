import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import tropikosImg from "@/assets/tropikos.jpg.asset.json";
import oskrImg from "@/assets/oskr.jpg.asset.json";
import logoAsset from "@/assets/tolm-logo.png.asset.json";

type Artist = {
  slug: string;
  name: string;
  genre: string;
  img: string;
  bio: string[];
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

  return (
    <main className="grain min-h-screen bg-background text-foreground">
      {/* Top bar */}
      <header className="sticky top-0 z-50 border-b border-accent/30 bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5">
          <Link to="/" className="flex items-center gap-3">
            <img src={logoAsset.url} alt="Tölm Records" className="h-12 w-auto md:h-14" />
          </Link>
          <Link
            to="/"
            className="font-mono text-xs uppercase tracking-[0.2em] text-foreground/80 hover:text-accent"
          >
            ← Volver
          </Link>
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
                Roster · Tölm
              </span>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-7 lg:pl-6">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-foreground/60">
              — Artista
            </p>
            <h1 className="mt-3 font-display text-6xl leading-[0.9] tracking-tight md:text-8xl">
              {artist.name}
            </h1>
            <p className="mt-4 font-mono text-xs uppercase tracking-[0.22em] text-accent">
              {artist.genre}
            </p>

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
                Tienda · Boletos
              </Link>
              <Link
                to="/"
                hash="agenda"
                className="rounded-full border-2 border-foreground/40 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.18em] text-foreground/80 transition hover:border-accent hover:text-accent"
              >
                Ver agenda
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
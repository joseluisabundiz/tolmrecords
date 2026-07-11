import { createFileRoute, Link } from "@tanstack/react-router";
import logoAsset from "@/assets/tolm-logo.png.asset.json";
import { LangToggle } from "@/lib/i18n";
import s001 from "@/assets/showcase-001.jpg.asset.json";
import s002 from "@/assets/showcase-002.jpg.asset.json";
import s003 from "@/assets/showcase-003.jpg.asset.json";
import s004 from "@/assets/showcase-004.jpg.asset.json";
import s005 from "@/assets/showcase-005.png.asset.json";
import s006 from "@/assets/showcase-006.jpg.asset.json";

type Showcase = {
  n: string;
  title: string;
  venue: string;
  city: string;
  date: string;
  img: string;
  lineup: string[];
  description: string;
};

const SHOWCASES: Showcase[] = [
  {
    n: "001",
    title: "Opening Party",
    venue: "Fauno Bar Coctelería",
    city: "Guadalajara",
    date: "05 · SEP · 2025",
    img: s001.url,
    lineup: ["Bruno Montaño", "The Kazilics", "Tropikos", "Tornero"],
    description:
      "La noche que encendió a Tölm Records. Nuestro primer showcase — la apertura oficial del sello — reunió a la comunidad en Fauno Bar Coctelería para trazar el punto de partida: house y tech house con groove, palmeras y actitud. Un cierre abierto hasta cierre que marcó el tono de todo lo que vendría.",
  },
  {
    n: "002",
    title: "Tölm x Tito Club",
    venue: "Tito Club",
    city: "Guadalajara",
    date: "13 · SEP · 2025",
    img: s002.url,
    lineup: ["Katal", "Oscar K", "Tropikos", "Redhead"],
    description:
      "El segundo capítulo del sello aterrizó en Tito Club. Una noche cargada de percusiones, low-end contundente y selecciones que empujaron a la pista sin descanso. La primera colaboración con la casa que se convertiría en aliada del proyecto.",
  },
  {
    n: "003",
    title: "Ritual of Souls",
    venue: "Gallos Garden",
    city: "Guadalajara",
    date: "02 · NOV · 2025",
    img: s003.url,
    lineup: [
      "Meza b2b Erick V",
      "Katal b2b Castt",
      "Tropikos b2b Oskr",
      "Sr. Gallo",
      "Guille Sagrado",
    ],
    description:
      "Tölm Records & Aferravers presentaron un ritual al aire libre en Los Gallos Garden: un viaje espiritual a través del sonido, el ritmo y la conexión. Grooves, energía tribal y vibraciones de afro house honrando la vida y a los espíritus ancestrales que guían la pista.",
  },
  {
    n: "004",
    title: "Tölm Records Takeover",
    venue: "El Rey Mezcalería",
    city: "Guadalajara",
    date: "27 · MAR · 2026",
    img: s004.url,
    lineup: ["Tropikos", "Oskr", "The Kazilics"],
    description:
      "Takeover total en El Rey Mezcalería. Una noche donde el sello tomó las tornas de principio a fin, con residentes al frente y una selección afilada para una pista intensa y comprometida con el groove.",
  },
  {
    n: "005",
    title: "Tölm Records 005",
    venue: "NØVA",
    city: "Guadalajara",
    date: "2026",
    img: s005.url,
    lineup: [
      "Elnegroguerra",
      "Harrington",
      "Tropikos",
      "Oskr",
      "Yañez",
      "Vargas",
    ],
    description:
      "El quinto capítulo llegó a NØVA con el line-up más amplio hasta la fecha. Seis artistas del roster y aliados del sello marcando el paso de una escena que crece con cada showcase.",
  },
  {
    n: "006",
    title: "Bruja de Mentira",
    venue: "Tito Club",
    city: "Guadalajara",
    date: "11 · JUL · 2026",
    img: s006.url,
    lineup: [
      "El Negroguerra",
      "Geromme",
      "Oskr",
      "Pach",
      "Tropikos",
      "Yañez",
    ],
    description:
      "Regresamos a Tito Club para el sexto showcase: Bruja de Mentira. De 9 PM a 3 AM, seis artistas del universo Tölm dándole al tech house con actitud, dirección y muchísima cera para la pista.",
  },
];

export const Route = createFileRoute("/showcases")({
  head: () => ({
    meta: [
      { title: "Showcases — Tölm Records" },
      {
        name: "description",
        content:
          "Todos los showcases de Tölm Records: desde la Opening Party en Fauno hasta Bruja de Mentira en Tito Club. House y tech house en Guadalajara.",
      },
      { property: "og:title", content: "Showcases — Tölm Records" },
      {
        property: "og:description",
        content:
          "El archivo vivo del sello: cada noche, cada line-up, cada venue.",
      },
      { property: "og:image", content: s001.url },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ShowcasesPage,
});

function ShowcasesPage() {
  return (
    <main className="grain min-h-screen bg-background text-foreground">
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
              ← Volver
            </Link>
          </div>
        </div>
      </header>

      <section className="border-b border-foreground/15">
        <div className="mx-auto max-w-[1400px] px-6 py-16 md:py-24">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-foreground/60">
            — Archivo
          </p>
          <h1 className="mt-3 font-display text-6xl leading-[0.9] tracking-tight md:text-8xl">
            Nuestros <span className="text-accent">showcases</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base text-foreground/75 md:text-lg">
            Cada noche que ha construido a Tölm Records. Line-ups, venues y la
            memoria de una escena que crece con cada capítulo.
          </p>
        </div>
      </section>

      <section className="border-b border-foreground/15">
        <div className="mx-auto max-w-[1400px] px-6 py-16 space-y-24 md:py-24">
          {SHOWCASES.map((s, i) => (
            <article
              key={s.n}
              id={s.n}
              className={`grid grid-cols-12 gap-6 md:gap-10 items-center ${
                i % 2 === 1 ? "md:[&>div:first-child]:order-2" : ""
              }`}
            >
              <div className="col-span-12 md:col-span-5">
                <div className="relative aspect-[3/4] w-full overflow-hidden border-4 border-accent bg-foreground">
                  <img
                    src={s.img}
                    alt={`Showcase ${s.n} — ${s.title}`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute left-3 top-3 bg-accent px-2 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-ink">
                    Showcase {s.n}
                  </span>
                </div>
              </div>

              <div className="col-span-12 md:col-span-7">
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent">
                  {s.date} · {s.city}
                </p>
                <h2 className="mt-3 font-display text-4xl leading-[0.95] tracking-tight md:text-6xl">
                  {s.title}
                </h2>
                <p className="mt-2 font-mono text-xs uppercase tracking-[0.22em] text-foreground/70">
                  {s.venue}
                </p>
                <p className="mt-6 max-w-xl text-base text-foreground/80 md:text-lg">
                  {s.description}
                </p>

                <div className="mt-8">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-foreground/60">
                    Line-up
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {s.lineup.map((name) => (
                      <li
                        key={name}
                        className="border border-foreground/30 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground/80"
                      >
                        {name}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-accent text-ink">
        <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-6 px-6 py-16 md:flex-row md:items-center">
          <h2 className="font-display text-4xl leading-tight tracking-tight md:text-6xl">
            ¿Vienes al siguiente?
          </h2>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/tienda"
              className="rounded-full border-2 border-ink bg-ink px-6 py-3 font-mono text-xs uppercase tracking-[0.2em] text-accent transition hover:bg-transparent hover:text-ink"
            >
              Tienda · Boletos
            </Link>
            <Link
              to="/"
              hash="agenda"
              className="rounded-full border-2 border-ink px-6 py-3 font-mono text-xs uppercase tracking-[0.2em] text-ink transition hover:bg-ink hover:text-accent"
            >
              Ver agenda
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
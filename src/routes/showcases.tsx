import { createFileRoute, Link } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";
import { Lightbox } from "@/components/Lightbox";
import s001 from "@/assets/showcase-001.jpg.asset.json";
import s002 from "@/assets/showcase-002.jpg.asset.json";
import s003 from "@/assets/showcase-003.jpg.asset.json";
import s004 from "@/assets/showcase-004.jpg.asset.json";
import s005 from "@/assets/showcase-005.png.asset.json";
import s006 from "@/assets/showcase-006.jpg.asset.json";
import s007 from "@/assets/showcase-007-sakro.png.asset.json";
import sMejia from "@/assets/showcase-mejia.png.asset.json";
import sBipBip from "@/assets/showcase-bipbip.jpg.asset.json";
import sSunday from "@/assets/showcase-sunday-sessions.png.asset.json";
import sSessionsTito from "@/assets/showcase-tolm-sessions-tito.png.asset.json";
import grooveLogo from "@/assets/groove-selektors.png.asset.json";
import opening1 from "@/assets/opening-1.jpg.asset.json";
import opening2 from "@/assets/opening-2.jpg.asset.json";
import opening3 from "@/assets/opening-3.jpg.asset.json";
import cube from "@/assets/hero-cube.jpg.asset.json";
import liveDj from "@/assets/live-dj.jpg.asset.json";
import tito1 from "@/assets/tito-1.jpg.asset.json";
import tito2 from "@/assets/tito-2.jpg.asset.json";
import tito3 from "@/assets/tito-3.jpg.asset.json";
import tito4 from "@/assets/tito-4.jpg.asset.json";
import tito5 from "@/assets/tito-5.jpg.asset.json";
import gallos1 from "@/assets/gallos-1.jpg.asset.json";
import gallos2 from "@/assets/gallos-2.jpg.asset.json";
import gallos3 from "@/assets/gallos-3.jpg.asset.json";
import gallos4 from "@/assets/gallos-4.jpg.asset.json";
import gallos5 from "@/assets/gallos-5.jpg.asset.json";
import { useState } from "react";

type Showcase = {
  n: string;
  label?: { es: string; en: string };
  title: string;
  venue: string;
  city: string;
  date: string;
  img: string;
  video?: string;
  lineup: string[];
  description: { es: string; en: string };
  gallery?: string[];
  ticketUrl?: string;
  collabLogo?: string;
  collabName?: string;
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
    description: {
      es: "La noche que encendió a Tölm Records. Nuestro primer showcase — la apertura oficial del sello — reunió a la comunidad en Fauno Bar Coctelería para trazar el punto de partida: house y tech house con groove, palmeras y actitud.",
      en: "The night that lit Tölm Records. Our first showcase — the label's official opening — gathered the community at Fauno Bar Coctelería to set the starting point: house and tech house with groove, palms and attitude.",
    },
    gallery: [opening1.url, opening2.url, opening3.url],
  },
  {
    n: "002",
    title: "Tölm x Tito Club",
    venue: "Tito Club",
    city: "Guadalajara",
    date: "13 · SEP · 2025",
    img: s002.url,
    lineup: ["Katal", "Oscar K", "Tropikos", "Redhead"],
    description: {
      es: "El segundo capítulo del sello aterrizó en Tito Club. Una noche cargada de percusiones, low-end contundente y selecciones que empujaron a la pista sin descanso.",
      en: "The label's second chapter landed at Tito Club. A night loaded with percussion, punchy low-end and selections that pushed the floor nonstop.",
    },
    gallery: [cube.url, liveDj.url, tito1.url, tito2.url, tito3.url, tito4.url, tito5.url],
  },
  {
    n: "BIPBIP",
    label: { es: "Colaboración especial", en: "Special collaboration" },
    title: "Tölm Records x Bip Bip Radio",
    venue: "Bip Bip Radio",
    city: "Guadalajara",
    date: "02 · OCT · 2025",
    img: sBipBip.url,
    lineup: ["Tropikos", "Oskr", "Quimérico", "Kevin Zaf"],
    description: {
      es: "Colaboración especial con Bip Bip Radio, la radio independiente en línea que transmite sets y programas de la escena electrónica local. Cuatro selectores del universo Tölm tomaron la cabina para una transmisión de house y tech house sin filtros, pensada para escucharse en casa o en la carretera.",
      en: "Special collaboration with Bip Bip Radio, the independent online radio broadcasting sets and shows from the local electronic scene. Four selectors from the Tölm universe took over the booth for an unfiltered house and tech house broadcast, made for listening at home or on the road.",
    },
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
    description: {
      es: "Tölm Records & Aferravers presentaron un ritual al aire libre en Los Gallos Garden: un viaje espiritual a través del sonido, el ritmo y la conexión.",
      en: "Tölm Records & Aferravers presented an open-air ritual at Los Gallos Garden: a spiritual journey through sound, rhythm and connection.",
    },
    gallery: [gallos1.url, gallos2.url, gallos3.url, gallos4.url, gallos5.url],
  },
  {
    n: "004",
    title: "Tölm Records Takeover",
    venue: "El Rey Mezcalería",
    city: "Guadalajara",
    date: "27 · MAR · 2026",
    img: s004.url,
    lineup: ["Tropikos", "Oskr", "The Kazilics"],
    description: {
      es: "Takeover total en El Rey Mezcalería. Una noche donde el sello tomó las tornas de principio a fin, con residentes al frente y una selección afilada.",
      en: "Total takeover at El Rey Mezcalería. A night where the label took the reins from start to finish, with residents up front and a sharp selection.",
    },
  },
  {
    n: "SUNDAY",
    label: { es: "Tölm Sessions", en: "Tölm Sessions" },
    title: "Sunday Sessions",
    venue: "Tölm Records",
    city: "Guadalajara",
    date: "26 · ABR · 2026",
    img: sSunday.url,
    lineup: ["Bri5a", "Oskr", "Ana Julia"],
    description: {
      es: "Edición dominical de Tölm Sessions: a las 7:00 PM y sin cover, tres selectores toman la curaduría para una tarde-noche relajada donde el house se escucha en su versión más íntima.",
      en: "Sunday edition of Tölm Sessions: 7:00 PM, no cover, three selectors take over the curation for a laid-back evening where house is heard in its most intimate form.",
    },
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
    description: {
      es: "El quinto capítulo llegó a NØVA con el line-up más amplio hasta la fecha. Seis artistas del roster y aliados del sello marcando el paso de una escena que crece con cada showcase.",
      en: "The fifth chapter landed at NØVA with the widest line-up to date. Six artists from the roster and label allies setting the pace of a scene that grows with each showcase.",
    },
  },
  {
    n: "ANIV",
    label: { es: "Aniversario · Colaboración", en: "Anniversary · Collaboration" },
    title: "Mejia — Tropikos First Anniversary",
    venue: "Tito Club",
    city: "Guadalajara",
    date: "26 · JUN · 2026",
    img: sMejia.url,
    lineup: ["Mejia (Fünk Club)", "Geromme & Sergio", "Tropikos"],
    description: {
      es: "Tito Club presenta a Mejia (Fünk Club) en una noche muy especial: el primer aniversario de Tropikos. De 9 PM a 3 AM, una celebración de la música, la gente y todo lo que hemos construido juntos.",
      en: "Tito Club presents Mejia (Fünk Club) on a very special night: Tropikos' first anniversary. From 9 PM to 3 AM, a celebration of the music, the people and everything we have built together.",
    },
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
    description: {
      es: "Regresamos a Tito Club para el sexto showcase: Bruja de Mentira. De 9 PM a 3 AM, seis artistas del universo Tölm dándole al tech house con actitud.",
      en: "Back at Tito Club for the sixth showcase: Bruja de Mentira. From 9 PM to 3 AM, six artists from the Tölm universe delivering tech house with attitude.",
    },
  },
  {
    n: "COLAB",
    label: { es: "Colaboración especial", en: "Special collaboration" },
    title: "Sakro",
    venue: "Tito Club",
    city: "Guadalajara",
    date: "05 · SEP · 2026",
    img: s007.url,
    lineup: ["Sakro", "Anguiano", "Ibid J", "Tropikos", "Yañez"],
    description: {
      es: "Desde Aguascalientes, Sakro se ha consolidado como uno de los referentes mexicanos del House y Minimal. Con lanzamientos en Raum…Musik, Half Baked, Bon Vivant y Rawax, su sonido combina la profundidad de texturas crudas e influencias del Jazz, Soul y Hip-Hop. El 5 de septiembre llega a Tito Club con Groove Selektors® y TÖLM.",
      en: "From Aguascalientes, Sakro has become one of Mexico's key references in House and Minimal. With releases on Raum…Musik, Half Baked, Bon Vivant and Rawax, his sound blends the depth of raw textures with Jazz, Soul and Hip-Hop influences. On September 5th he lands at Tito Club with Groove Selektors® and TÖLM.",
    },
    ticketUrl: "https://es.ra.co/events/2523992",
    collabLogo: grooveLogo.url,
    collabName: "Groove Selektors",
  },
  {
    n: "SESSIONS",
    label: { es: "Tölm Sessions", en: "Tölm Sessions" },
    title: "Tölm Sessions — Tito Club",
    venue: "Tito Club",
    city: "Guadalajara",
    date: "20 · NOV · 2026",
    img: sSessionsTito.url,
    lineup: ["Castt", "Sonic Bomer b2b Quimérico", "Oskr"],
    description: {
      es: "Jueves 20, de 9 PM a 3 AM en Tito Club. Tölm Sessions es nuestro nuevo formato pensado especialmente para la experiencia de club: en cada edición invitamos a artistas y DJs a tomar el control de la curaduría musical. Cada uno trae su propio sonido, su propia identidad y su visión particular de lo que debe sonar en la pista.",
      en: "Thursday 20, 9 PM to 3 AM at Tito Club. Tölm Sessions is our new club-focused format: each edition we invite artists and DJs to take control of the musical curation. Everyone brings their own sound, their own identity and their particular vision of what the floor should hear.",
    },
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
  const { t, lang } = useI18n();
  const [openGallery, setOpenGallery] = useState<string | null>(null);
  return (
    <main className="grain min-h-screen bg-background text-foreground">
      <section className="border-b border-foreground/15">
        <div className="mx-auto max-w-[1400px] px-6 py-16 md:py-24">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-foreground/60">
            {t("sc.archive")}
          </p>
          <h1 className="mt-3 font-display text-6xl leading-[0.9] tracking-tight md:text-8xl">
            {t("sc.title1")} <span className="text-accent">{t("sc.title2")}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base text-foreground/75 md:text-lg">
            {t("sc.desc")}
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
                    {s.label ? s.label[lang] : `Showcase ${s.n}`}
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
                  {s.description[lang]}
                </p>

                <div className="mt-8">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-foreground/60">
                    {t("sc.lineup")}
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

                {s.collabLogo ? (
                  <div className="mt-8 flex flex-col items-start gap-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-foreground/60">
                      {lang === "en" ? "In collaboration with" : "En colaboración con"}
                    </span>
                    <img
                      src={s.collabLogo}
                      alt={s.collabName ?? ""}
                      loading="lazy"
                      className="h-20 w-auto invert md:h-32"
                    />
                  </div>
                ) : null}

                {s.ticketUrl ? (
                  <div className="mt-6">
                    <a
                      href={s.ticketUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border-2 border-accent bg-accent px-5 py-2.5 font-mono text-xs uppercase tracking-[0.18em] text-ink transition hover:bg-transparent hover:text-accent"
                    >
                      Tickets · RA
                      <span>→</span>
                    </a>
                  </div>
                ) : null}

                {s.gallery && s.gallery.length > 0 ? (
                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => setOpenGallery(s.n)}
                      className="inline-flex items-center gap-2 rounded-full border-2 border-accent px-5 py-2.5 font-mono text-xs uppercase tracking-[0.18em] text-accent transition hover:bg-accent hover:text-ink"
                    >
                      {t("sc.gallery")} · {s.gallery.length}
                      <span>→</span>
                    </button>
                  </div>
                ) : s.ticketUrl ? null : (
                  <div className="mt-6">
                    <span className="inline-flex items-center rounded-full border-2 border-foreground/25 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.18em] text-foreground/50">
                      {lang === "en" ? "Coming soon" : "Próximamente"}
                    </span>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-accent text-ink">
        <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-6 px-6 py-16 md:flex-row md:items-center">
          <h2 className="font-display text-4xl leading-tight tracking-tight md:text-6xl">
            {t("sc.cta.next")}
          </h2>
          <div className="flex flex-wrap gap-3">
            
              <a href="mailto:info@tolmrecords.com"
              className="rounded-full border-2 border-ink bg-ink px-6 py-3 font-mono text-xs uppercase tracking-[0.2em] text-accent transition hover:bg-transparent hover:text-ink"
            >
              {t("nav.contact")}
            </a>
            <Link
              to="/"
              hash="agenda"
              className="rounded-full border-2 border-ink px-6 py-3 font-mono text-xs uppercase tracking-[0.2em] text-ink transition hover:bg-ink hover:text-accent"
            >
              {t("art.agendaCta")}
            </Link>
          </div>
        </div>
      </section>

      {openGallery && (() => {
        const s = SHOWCASES.find((x) => x.n === openGallery);
        if (!s?.gallery) return null;
        return (
          <div className="fixed inset-0 z-[150] bg-ink/95 backdrop-blur overflow-y-auto">
            <button
              type="button"
              onClick={() => setOpenGallery(null)}
              className="fixed right-4 top-4 z-10 h-10 w-10 border border-accent text-accent hover:bg-accent hover:text-ink"
            >✕</button>
            <div className="mx-auto max-w-[1400px] px-6 py-16">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent">Showcase {s.n} · {s.title}</p>
              <h3 className="mt-3 font-display text-4xl tracking-tight text-cream md:text-6xl">{t("sc.gallery")}</h3>
              <div className="mt-10">
                <Lightbox images={s.gallery} alt={s.title} className="grid grid-cols-2 gap-4 md:grid-cols-3" />
              </div>
            </div>
          </div>
        );
      })()}
    </main>
  );
}

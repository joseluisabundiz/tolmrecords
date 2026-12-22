import { AutoVideo } from "@/components/AutoVideo";
import { AlternatingVideo } from "@/components/AlternatingVideo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { RaEventLink } from "@/components/RaEventLink";
import { useI18n } from "@/lib/i18n";
import { Lightbox } from "@/components/Lightbox";
import { findArtistByLineupName } from "@/lib/artists";
import s001 from "@/assets/showcase-001.jpg.asset.json";
import s002 from "@/assets/showcase-002.jpg.asset.json";
import s003 from "@/assets/showcase-003.jpg.asset.json";
import s004 from "@/assets/showcase-004.jpg.asset.json";
import s005 from "@/assets/showcase-005.png.asset.json";
import s006 from "@/assets/showcase-006.jpg.asset.json";
import s007 from "@/assets/showcase-007-sakro.png.asset.json";
import sBipBip from "@/assets/showcase-bipbip.jpg.asset.json";
import sInoportuno from "@/assets/showcase-inoportuno.mp4.asset.json";
import sInoportunoPoster from "@/assets/showcase-inoportuno.jpg.asset.json";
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
import titoVideo from "@/assets/showcase-002-tito.mp4.asset.json";
import ino1 from "@/assets/inoportuno-00009853.jpg.asset.json";
import ino2 from "@/assets/inoportuno-00009859.jpg.asset.json";
import ino3 from "@/assets/inoportuno-00009868.jpg.asset.json";
import ino4 from "@/assets/inoportuno-00009869.jpg.asset.json";
import ino5 from "@/assets/inoportuno-00009874.jpg.asset.json";
import ino6 from "@/assets/inoportuno-00009883.jpg.asset.json";
import ino7 from "@/assets/inoportuno-00009890.jpg.asset.json";
import ino8 from "@/assets/inoportuno-00009903.jpg.asset.json";
import { useEffect, useRef, useState } from "react";

type Showcase = {
  n: string;
  label?: { es: string; en: string };
  title: string;
  venue: string;
  city: string;
  date: string;
  img: string;
  video?: string;
  /** Varios clips en secuencia; el de inicio alterna entre visitas. */
  videos?: string[];
  lineup: string[];
  description: { es: string; en: string };
  gallery?: string[];
  collabLogo?: string;
  collabName?: string;
  /** Most collab logos are solid black on transparent and need CSS invert
   * to read white on the dark card. Some (e.g. a logo whose art is already
   * white with a soft black outline) must NOT be inverted, or the white
   * fill turns black and only the fuzzy outline halo remains visible. */
  collabLogoInvert?: boolean;
  /** Known width/height ratio (e.g. 9/16). When set, skips runtime detection
   * entirely so vertical/horizontal pieces render at their correct shape
   * immediately, with no black letterbox while JS loads/hydrates. */
  ratio?: number;
};

/**
 * Cover media for a showcase card. Detects the real aspect ratio of the
 * image/video once it loads and resizes its own container to match it
 * exactly, so vertical (9:16) pieces show full-height without being cropped,
 * and horizontal pieces keep their natural widescreen shape — instead of the
 * old fixed 3:4 + object-cover box, which cut off anything that wasn't
 * already close to 3:4.
 */
function ShowcaseMedia({ s, label }: { s: Showcase; label: string }) {
  const [ratio, setRatio] = useState<number | null>(s.ratio ?? null);
  const mediaRef = useRef<HTMLVideoElement | HTMLImageElement>(null);

  // Covers the case where the browser already loaded/decoded the image or
  // video (e.g. from cache, or before React finished hydrating) so the
  // onLoad/onLoadedMetadata event never fires after our handler attaches —
  // without this, that item stays stuck at the fallback 3:4 box forever.
  useEffect(() => {
    if (s.ratio) return; // already known, nothing to detect
    const el = mediaRef.current;
    if (!el) return;
    if (el instanceof HTMLVideoElement) {
      if (el.readyState >= 1 && el.videoWidth && el.videoHeight) {
        setRatio(el.videoWidth / el.videoHeight);
      }
    } else if (el.complete && el.naturalWidth && el.naturalHeight) {
      setRatio(el.naturalWidth / el.naturalHeight);
    }
  }, [s.ratio]);

  return (
    <div
      className="relative mx-auto w-full overflow-hidden border-4 border-accent bg-ink"
      style={{ aspectRatio: ratio ?? 3 / 4 }}
    >
      {s.videos?.length ? (
        <AlternatingVideo
          ref={mediaRef as React.RefObject<HTMLVideoElement>}
          sources={s.videos}
          storageKey={`tolm-showcase-${s.n}-start`}
          fallback={s.n === "007" ? "/media/showcase-007/showcase-007.webp" : undefined}
          poster={s.img}
          autoPlay
          muted
          playsInline
          preload="metadata"
          aria-label={`${s.title} — ${s.venue}`}
          className="h-full w-full object-cover"
        />
      ) : s.video ? (
        <AutoVideo
          ref={mediaRef as React.RefObject<HTMLVideoElement>}
          src={s.video}
          fallback={s.n === "007" ? "/media/showcase-007/showcase-007.webp" : undefined}
          poster={s.img}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={`${s.title} — ${s.venue}`}
          onLoadedMetadata={(e) => {
            if (s.ratio) return;
            const v = e.currentTarget;
            if (v.videoWidth && v.videoHeight) setRatio(v.videoWidth / v.videoHeight);
          }}
          className="h-full w-full object-cover"
        />
      ) : (
        <img
          ref={mediaRef as React.RefObject<HTMLImageElement>}
          src={s.img}
          alt={`Showcase ${s.n} — ${s.title}`}
          loading="lazy"
          onLoad={(e) => {
            if (s.ratio) return;
            const img = e.currentTarget;
            if (img.naturalWidth && img.naturalHeight)
              setRatio(img.naturalWidth / img.naturalHeight);
          }}
          className="h-full w-full object-cover"
        />
      )}
      <span className="absolute left-3 top-3 bg-accent px-2 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-ink">
        {label}
      </span>
    </div>
  );
}

const SHOWCASES: Showcase[] = [
  {
    n: "001",
    title: "Opening Party",
    venue: "Fauno Bar Coctelería",
    city: "Guadalajara",
    date: "05 · SEP · 2025",
    img: s001.url,
    video: "/media/tolm-fauno.mp4",
    ratio: 9 / 16,
    lineup: ["Bruno Montaño", "The Kazilics", "Tropikos", "Tornero"],
    description: {
      es: "El inicio de un proyecto preparado con cuidado: la apertura del sello. Una curaduría selecta y analizada con detalle para este viaje sonoro. Cuatro selectores, un aforo pequeño en Fauno Bar Coctelería y el punto de partida de todo lo que vino después.",
      en: "The start of a project prepared with care: the label's opening. A selective, carefully considered curation for this sonic journey. Four selectors, a small room at Fauno Bar Coctelería, and the starting point for everything that followed.",
    },
    gallery: [
      opening1.url,
      opening2.url,
      opening3.url,
      "/media/opening-party/opening-01.jpg",
      "/media/opening-party/opening-02.jpg",
      "/media/opening-party/opening-03.jpg",
      "/media/opening-party/opening-04.jpg",
      "/media/opening-party/opening-05.jpg",
      "/media/opening-party/opening-06.jpg",
      "/media/opening-party/opening-07.jpg",
      "/media/opening-party/opening-08.jpg",
      "/media/opening-party/opening-09.jpg",
      "/media/opening-party/opening-10.jpg",
      "/media/opening-party/opening-11.jpg",
      "/media/opening-party/opening-12.jpg",
      "/media/opening-party/opening-13.jpg",
      "/media/opening-party/opening-14.jpg",
      "/media/opening-party/opening-15.jpg",
      "/media/opening-party/opening-16.jpg",
    ],
  },
  {
    n: "002",
    title: "Tölm x Tito Club",
    venue: "Tito Club",
    city: "Guadalajara",
    date: "13 · SEP · 2025",
    img: s002.url,
    video: titoVideo.url,
    lineup: ["Katal", "Oscar K", "Tropikos", "Redhead"],
    description: {
      es: "Después del éxito de la Opening Party, Tölm Records presenta su Showcase 002 en Tito Club. Una selección especial del roster, reflejo de la propuesta y visión que nos define: house y tech house de principio a fin, con cóctel de bienvenida para los primeros en llegar y entrada libre.",
      en: "After the success of the Opening Party, Tölm Records presents Showcase 002 at Tito Club. A special selection from the roster, reflecting the vision that defines us: house and tech house from start to finish, with a welcome cocktail for early arrivals and free entry.",
    },
    gallery: [
      cube.url,
      liveDj.url,
      tito1.url,
      tito2.url,
      tito3.url,
      tito4.url,
      tito5.url,
      "/media/tolm-x-tito/IMG_0203.jpg",
      "/media/tolm-x-tito/IMG_0204.jpg",
      "/media/tolm-x-tito/IMG_0208.jpg",
      "/media/tolm-x-tito/IMG_0209.jpg",
      "/media/tolm-x-tito/IMG_0210.jpg",
      "/media/tolm-x-tito/IMG_0211.jpg",
      "/media/tolm-x-tito/IMG_0212.jpg",
      "/media/tolm-x-tito/IMG_0217.jpg",
      "/media/tolm-x-tito/IMG_0218.jpg",
      "/media/tolm-x-tito/IMG_0219.jpg",
      "/media/tolm-x-tito/IMG_0221.jpg",
    ],
  },
  {
    n: "BIPBIP",
    label: { es: "Colaboración", en: "Collaboration" },
    title: "Tölm Records x Bip Bip Radio",
    venue: "Bip Bip Radio",
    city: "Guadalajara",
    date: "02 · OCT · 2025",
    img: sBipBip.url,
    lineup: ["Tropikos", "Oskr", "Quimérico", "Kevin Zaf"],
    description: {
      es: "Takeover en Bip Bip Radio, plataforma independiente en línea dedicada a la escena electrónica local. Cuatro sets grabados en cabina, sin pista de por medio, disponibles después en su canal de YouTube.",
      en: "Takeover at Bip Bip Radio, an independent online platform for the local electronic scene. Four booth sets, no dancefloor involved, later published on their YouTube channel.",
    },
  },
  {
    n: "003",
    title: "Ritual of Souls",
    venue: "Gallos Garden",
    city: "Guadalajara",
    date: "02 · NOV · 2025",
    img: s003.url,
    video: "/media/ritual-of-souls.mp4",
    ratio: 9 / 16,
    lineup: [
      "Meza b2b Erick V",
      "Katal b2b Castt",
      "Tropikos b2b Oskr",
      "Sr. Gallo",
      "Guille Sagrado",
    ],
    description: {
      es: "Después de una breve pausa, Tölm Records y Aferravers regresan con Ritual of Souls: una curaduría meticulosa pensada como viaje sonoro. Al aire libre en Gallos Garden, con grooves profundos, afro vibes, tres b2b y una noche larga.",
      en: "After a short break, Tölm Records and Aferravers return with Ritual of Souls: a meticulous curation built as a sonic journey. Open air at Gallos Garden, with deep grooves, afro vibes, three b2b sets and a long night.",
    },
    collabLogo: "/logos/collab/aferravers.png",
    collabName: "Aferravers",
    collabLogoInvert: false,
    gallery: [
      gallos1.url,
      gallos2.url,
      gallos3.url,
      gallos4.url,
      gallos5.url,
      "/media/ritual-of-souls/ritual-01.jpg",
      "/media/ritual-of-souls/ritual-02.jpg",
      "/media/ritual-of-souls/ritual-03.jpg",
      "/media/ritual-of-souls/ritual-04.jpg",
      "/media/ritual-of-souls/ritual-05.jpg",
      "/media/ritual-of-souls/ritual-06.jpg",
      "/media/ritual-of-souls/ritual-07.jpg",
      "/media/ritual-of-souls/ritual-08.jpg",
      "/media/ritual-of-souls/ritual-09.jpg",
      "/media/ritual-of-souls/ritual-10.jpg",
      "/media/ritual-of-souls/ritual-11.jpg",
      "/media/ritual-of-souls/ritual-12.jpg",
      "/media/ritual-of-souls/ritual-13.jpg",
      "/media/ritual-of-souls/ritual-14.jpg",
      "/media/ritual-of-souls/ritual-15.jpg",
      "/media/ritual-of-souls/ritual-16.jpg",
      "/media/ritual-of-souls/ritual-17.jpg",
      "/media/ritual-of-souls/ritual-18.jpg",
      "/media/ritual-of-souls/ritual-19.jpg",
      "/media/ritual-of-souls/ritual-20.jpg",
    ],
  },
  {
    n: "SESSIONS",
    label: { es: "Tölm Sessions", en: "Tölm Sessions" },
    title: "Tölm Sessions — Tito Club",
    venue: "Tito Club",
    city: "Guadalajara",
    date: "20 · NOV · 2025",
    img: sSessionsTito.url,
    lineup: ["Castt", "Sonic Bomer b2b Quimérico", "Oskr"],
    description: {
      es: "Tölm Sessions es nuestro formato de club: invitamos a varios artistas y DJs a hacerse cargo de la curaduría musical de la noche, explorando los sonidos que representan su identidad y su visión en la pista. Jueves, de 9 PM a 3 AM en Tito Club.",
      en: "Tölm Sessions is our club format: we invite artists and DJs to take over the night's curation, exploring the sounds that represent their identity and their vision on the floor. Thursday, 9 PM to 3 AM at Tito Club.",
    },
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
      es: "Tölm Records vuelve a la actividad. Showcase 004 con un all-stars del colectivo: noche completa a cargo del sello en El Rey Mezcalería, con los residentes al frente.",
      en: "Tölm Records is back. Showcase 004 with a collective all-stars line-up: a full night run by the label at El Rey Mezcalería, with the residents up front.",
    },
  },
  {
    n: "INOPORTUNO",
    label: { es: "Colaboración", en: "Collaboration" },
    title: "Inoportuno",
    venue: "Inoportuno",
    city: "Guadalajara",
    date: "09 · ABR · 2026",
    img: sInoportunoPoster.url,
    video: sInoportuno.url,
    lineup: ["Warm Up: Tropikos b2b Oskr (Tölm Records)", "Bastián (4Letters)", "D'Hor (4Letters)"],
    description: {
      es: "Tropikos b2b Oskr abren la noche de Inoportuno Sessions, un cruce entre 4Letters y Tölm Records, seguidos por Bastián y D'Hor de 4Letters.",
      en: "Tropikos b2b Oskr open the Inoportuno Sessions night, a crossover between 4Letters and Tölm Records, followed by Bastián and D'Hor from 4Letters.",
    },
    gallery: [ino1.url, ino2.url, ino3.url, ino4.url, ino5.url, ino6.url, ino7.url, ino8.url],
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
      es: "Edición dominical de Tölm Sessions: tres invitados toman la curaduría de la tarde y exploran los sonidos que representan su identidad y su visión en la pista. Desde las 7 PM, sin cover.",
      en: "Sunday edition of Tölm Sessions: three guests take over the afternoon's curation and explore the sounds that represent their identity and their vision on the floor. From 7 PM, no cover.",
    },
    gallery: [
      "/media/sunday-sessions/sunday-01.jpg",
      "/media/sunday-sessions/sunday-02.jpg",
      "/media/sunday-sessions/sunday-03.jpg",
      "/media/sunday-sessions/sunday-04.jpg",
      "/media/sunday-sessions/sunday-05.jpg",
      "/media/sunday-sessions/sunday-06.jpg",
      "/media/sunday-sessions/sunday-07.jpg",
      "/media/sunday-sessions/sunday-08.jpg",
      "/media/sunday-sessions/sunday-09.jpg",
      "/media/sunday-sessions/sunday-10.jpg",
      "/media/sunday-sessions/sunday-11.jpg",
      "/media/sunday-sessions/sunday-12.jpg",
      "/media/sunday-sessions/sunday-13.jpg",
      "/media/sunday-sessions/sunday-14.jpg",
      "/media/sunday-sessions/sunday-15.jpg",
      "/media/sunday-sessions/sunday-16.jpg",
      "/media/sunday-sessions/sunday-17.jpg",
      "/media/sunday-sessions/sunday-18.jpg",
      "/media/sunday-sessions/sunday-19.jpg",
      "/media/sunday-sessions/sunday-20.jpg",
    ],
  },
  {
    n: "005",
    title: "Tölm Records 005",
    venue: "NØVA",
    city: "Guadalajara",
    date: "2026",
    img: s005.url,
    lineup: ["Elnegroguerra", "Harrington", "Tropikos", "Oskr", "Yaňez", "Vargas"],
    description: {
      es: "El line-up más amplio hasta la fecha: seis artistas del roster y aliados del sello se reúnen en NØVA para el Showcase 005.",
      en: "The widest line-up so far: six roster artists and label allies gather at NØVA for Showcase 005.",
    },
  },
  {
    n: "ANIV",
    label: { es: "Aniversario", en: "Anniversary" },
    title: "Mejia — Tropikos First Anniversary",
    venue: "Tito Club",
    city: "Guadalajara",
    date: "26 · JUN · 2026",
    img: "/media/tropikos-1er-aniversario.jpg",
    ratio: 3240 / 4050,
    lineup: ["Mejia (Fünk Club)", "Geromme & Sergio", "Tropikos"],
    description: {
      es: "Tito Club presenta a Mejía (Fünk Club) en el primer aniversario de Tropikos. Una curaduría fina donde el minimal, el house y el tech house se entrelazan en un viaje sonoro preciso y envolvente: un punto de encuentro entre sonidos, artistas y público. De 9 PM a 3 AM.",
      en: "Tito Club presents Mejía (Fünk Club) for Tropikos' first anniversary. A fine curation where minimal, house and tech house intertwine into a precise, immersive journey: a meeting point between sounds, artists and audience. 9 PM to 3 AM.",
    },
  },
  {
    n: "006",
    title: "Bruja de Mentira",
    venue: "Tito Club",
    city: "Guadalajara",
    date: "11 · JUL · 2026",
    img: s006.url,
    lineup: ["Bruja de Mentira", "Elnegroguerra", "Geromme", "Oskr", "Pach", "Tropikos", "Yaňez"],
    description: {
      es: "Tölm Records vuelve a la acción en Tito Club con el Showcase 006 y su invitada especial: Bruja de Mentira. Una noche dedicada al tech house, las sombras y los sonidos minimalistas, convocando a toda la comunidad. De 9 PM a 3 AM.",
      en: "Tölm Records returns to Tito Club with Showcase 006 and its special guest: Bruja de Mentira. A night devoted to tech house, shadows and minimal sounds, calling in the whole community. 9 PM to 3 AM.",
    },
  },
  {
    n: "COLAB",
    label: { es: "Colaboración", en: "Collaboration" },
    title: "Sakro",
    venue: "Tito Club",
    city: "Guadalajara",
    date: "05 · SEP · 2026",
    img: s007.url,
    lineup: ["Sakro", "Anguiano", "Ibid J", "Tropikos", "Yaňez"],
    description: {
      es: "Desde Aguascalientes, Sakro se ha consolidado como uno de los referentes mexicanos del house y el minimal, con lanzamientos en Raum…Musik, Half Baked, Bon Vivant y Rawax. Su sonido combina texturas crudas con influencias del jazz, soul y hip-hop. Llega a Tito Club con una selección cargada de grooves profundos, junto a Groove Selektors y Tölm Records.",
      en: "From Aguascalientes, Sakro has become one of Mexico's key references in house and minimal, with releases on Raum…Musik, Half Baked, Bon Vivant and Rawax. His sound blends raw textures with jazz, soul and hip-hop influences. He lands at Tito Club with a deep-groove selection, alongside Groove Selektors and Tölm Records.",
    },
    collabLogo: grooveLogo.url,
    collabName: "Groove Selektors",
  },
  {
    n: "ANIVERSARIO",
    label: { es: "Aniversario", en: "Anniversary" },
    title: "First Anniversary — Tölm Records",
    venue: "Tito Club",
    city: "Guadalajara",
    date: "17 · OCT · 2026",
    img: "/media/aniversario/flyer.jpg",
    video: "/media/aniversario/flyer-reel.mp4",
    ratio: 900 / 1600,
    lineup: ["Carbajal (Paradise Ibiza)", "Oskr", "Origel", "André & Rêves", "Tropikos"],
    description: {
      es: "Un año de house y tech house en Guadalajara, celebrado con quienes lo hicieron posible. Recibimos a Carbajal — único latino firmado con Paradise Ibiza — junto a Oskr, Origel, André & Rêves y Tropikos.",
      en: "A year of house and tech house in Guadalajara, celebrated with the people who made it happen. We welcomed Carbajal — the only Latino signed to Paradise Ibiza — alongside Oskr, Origel, André & Rêves and Tropikos.",
    },
  },
  {
    n: "007",
    label: { es: "Showcase", en: "Showcase" },
    title: "Tölm Records Showcase 007",
    venue: "Frester Room",
    city: "Tepatitlán de Morelos",
    date: "05 · DIC · 2026",
    img: "/media/showcase-007/flyer.jpg",
    videos: ["/media/showcase-007/showcase-007-a.mp4", "/media/showcase-007/showcase-007-b.mp4"],
    ratio: 9 / 16,
    lineup: ["BRI5A", "Tropikos (Hybrid Set Debut)", "Oskr"],
    description: {
      es: "Volvimos a la acción el 5 de diciembre con nuestro Showcase 007. Presentamos una selección de talento cuidada y curada para una noche especial en Los Altos de Jalisco. Una noche donde los protagonistas fueron los sonidos con identidad y a la vanguardia. 21:00 — 02:00. Gracias por vivir el dancefloor con nosotros.",
      en: "We were back in action on December 5th with our Showcase 007. A carefully curated selection of talent for a special night in Los Altos de Jalisco. A night where the stars were sounds with identity, at the cutting edge. 9 PM — 2 AM. Thanks for sharing the dancefloor with us.",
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
        content: "El archivo vivo del sello: cada noche, cada line-up, cada venue.",
      },
      { property: "og:image", content: s001.url },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ShowcasesPage,
});

function ShowcasesPage() {
  const { t, lang } = useI18n();

  // Images/videos above the target load after the first scroll, shifting the
  // layout, so re-align to the #hash a few times while the page settles.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const align = () =>
      document.getElementById(id)?.scrollIntoView({ behavior: "instant", block: "start" });
    const timers = [0, 400, 1000, 2000, 3500].map((ms) => window.setTimeout(align, ms));
    const cancel = () => timers.forEach(window.clearTimeout);
    window.addEventListener("wheel", cancel, { once: true, passive: true });
    window.addEventListener("touchstart", cancel, { once: true, passive: true });
    return () => {
      cancel();
      window.removeEventListener("wheel", cancel);
      window.removeEventListener("touchstart", cancel);
    };
  }, []);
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
          <p className="mt-6 max-w-2xl text-base text-foreground/75 md:text-lg">{t("sc.desc")}</p>
        </div>
      </section>

      <section className="border-b border-foreground/15">
        <div className="mx-auto max-w-[1400px] px-6 py-16 space-y-24 md:py-24">
          {SHOWCASES.map((s, i) => (
            <article
              key={s.n}
              id={s.n}
              className={`grid scroll-mt-40 grid-cols-12 gap-6 md:gap-10 items-center ${
                i % 2 === 1 || s.n === "007" ? "md:[&>div:first-child]:order-2" : ""
              }`}
            >
              <div className="col-span-12 md:col-span-5">
                <ShowcaseMedia s={s} label={s.label ? s.label[lang] : `Showcase ${s.n}`} />
              </div>

              <div className="col-span-12 md:col-span-7">
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent">
                  {s.n === "007" ? `${s.date} · ${s.venue} · ${s.city}` : `${s.date} · ${s.city}`}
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
                    {s.lineup.map((name) => {
                      const m = name.match(/^(Warm Up:\s*)?(.*?)(\s*\(.*\))?$/);
                      const prefix = m?.[1] ?? "";
                      const core = m?.[2] ?? name;
                      const suffix = m?.[3] ?? "";
                      const parts = core.split(/\s+b2b\s+/i);
                      const isB2B = parts.length > 1;
                      const normalized = name
                        .normalize("NFD")
                        .replace(/[\u0300-\u036f]/g, "")
                        .toLowerCase();
                      const isFeatured = normalized.startsWith("carbajal");
                      const base =
                        "border px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] transition";
                      const rosterOf = (n: string) => findArtistByLineupName(n);

                      if (isB2B) {
                        return (
                          <li key={name}>
                            <span
                              className={`${base} inline-block border-foreground/30 text-foreground/80`}
                            >
                              {prefix}
                              {parts.map((part, i) => {
                                const a = rosterOf(part);
                                return (
                                  <span key={part}>
                                    {i > 0 ? " b2b " : ""}
                                    {a ? (
                                      <Link
                                        to="/artistas/$slug"
                                        params={{ slug: a.slug }}
                                        className="text-accent underline decoration-accent/40 underline-offset-4 transition hover:bg-accent hover:text-ink"
                                      >
                                        {part} →
                                      </Link>
                                    ) : (
                                      part
                                    )}
                                  </span>
                                );
                              })}
                              {suffix}
                            </span>
                          </li>
                        );
                      }

                      const artist = rosterOf(core);
                      const itemClass = isFeatured
                        ? `${base} border-accent bg-accent font-bold text-ink hover:bg-transparent hover:text-accent`
                        : artist
                          ? `${base} border-accent/60 text-accent hover:bg-accent hover:text-ink`
                          : `${base} border-foreground/30 text-foreground/80`;
                      return (
                        <li key={name}>
                          {artist ? (
                            <Link
                              to="/artistas/$slug"
                              params={{ slug: artist.slug }}
                              className={itemClass}
                            >
                              {name} →
                            </Link>
                          ) : (
                            <span className={itemClass}>{name}</span>
                          )}
                        </li>
                      );
                    })}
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
                      className={`h-20 w-auto md:h-32 ${s.collabLogoInvert === false ? "" : "invert"}`}
                    />
                  </div>
                ) : null}

                {s.n === "007" && (
                  <div className="mt-8">
                    <RaEventLink />
                  </div>
                )}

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
                ) : null}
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
            <a
              href="mailto:info@tolmrecords.com"
              className="rounded-full border-2 border-ink bg-ink px-6 py-3 font-mono text-xs uppercase tracking-[0.2em] text-accent transition hover:bg-transparent hover:text-ink"
            >
              {t("nav.contact")}
            </a>
          </div>
        </div>
      </section>

      {openGallery &&
        (() => {
          const s = SHOWCASES.find((x) => x.n === openGallery);
          if (!s?.gallery) return null;
          return (
            <div className="fixed inset-0 z-[150] bg-ink/95 backdrop-blur overflow-y-auto">
              <button
                type="button"
                onClick={() => setOpenGallery(null)}
                className="fixed right-4 top-4 z-10 h-10 w-10 border border-accent text-accent hover:bg-accent hover:text-ink"
              >
                ✕
              </button>
              <div className="mx-auto max-w-[1400px] px-6 py-16">
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent">
                  Showcase {s.n} · {s.title}
                </p>
                <h3 className="mt-3 font-display text-4xl tracking-tight text-cream md:text-6xl">
                  {t("sc.gallery")}
                </h3>
                <div className="mt-10">
                  <Lightbox
                    images={s.gallery}
                    alt={s.title}
                    className="grid grid-cols-2 gap-4 md:grid-cols-3"
                  />
                </div>
              </div>
            </div>
          );
        })()}
    </main>
  );
}

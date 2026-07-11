import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "es" | "en";

type Dict = Record<string, { es: string; en: string }>;

export const T: Dict = {
  // top bar
  "top.est": { es: "Est. 2025 — Guadalajara, MX", en: "Est. 2025 — Guadalajara, MX" },
  "top.tag": { es: "House · Tech House · Showcases", en: "House · Tech House · Showcases" },
  "top.collective": { es: "Colectivo & sello independiente", en: "Independent collective & label" },
  "top.live": { es: "● En vivo", en: "● Live" },
  // nav
  "nav.artists": { es: "Artistas", en: "Artists" },
  "nav.showcases": { es: "Showcases", en: "Showcases" },
  "nav.agenda": { es: "Agenda", en: "Agenda" },
  "nav.label": { es: "Sello", en: "Label" },
  "nav.contact": { es: "Contacto", en: "Contact" },
  "nav.shop": { es: "Tienda · Boletos", en: "Shop · Tickets" },
  "nav.back": { es: "← Volver", en: "← Back" },
  // hero
  "hero.season": { es: "Vol. 005", en: "Vol. 005" },
  "hero.season2": { es: "Temporada 2026", en: "Season 2026" },
  "hero.h1a": { es: "HOUSE.", en: "HOUSE." },
  "hero.h1b": { es: "TECH HOUSE.", en: "TECH HOUSE." },
  "hero.h1c": { es: "DESDE", en: "FROM" },
  "hero.h1d": { es: "GUADALAJARA.", en: "GUADALAJARA." },
  "hero.desc": {
    es: "Tölm Records es un colectivo y sello de música electrónica con sede en Guadalajara. Creamos showcases, impulsamos talento emergente y compartimos sonidos de house y tech house con una visión fresca y auténtica.",
    en: "Tölm Records is a collective and electronic music label based in Guadalajara. We build showcases, push emerging talent and share house & tech house with a fresh, authentic vision.",
  },
  "hero.cta": { es: "Escuchar el sello", en: "Listen to the label" },
  "hero.hq": { es: "HQ · Colonia Americana", en: "HQ · Colonia Americana" },
  "hero.ring": { es: "· NUEVO · SHOWCASE 005 · GDL ·", en: "· NEW · SHOWCASE 005 · GDL ·" },
  // roster
  "roster.eyebrow": { es: "— 01 / Roster", en: "— 01 / Roster" },
  "roster.title": { es: "Nuestro roster", en: "Our roster" },
  "roster.link": { es: "Ver showcases →", en: "See showcases →" },
  // releases
  "rel.eyebrow": { es: "— 02 / Sello", en: "— 02 / Label" },
  "rel.title1": { es: "Últimos", en: "Latest" },
  "rel.title2": { es: "lanzamientos", en: "releases" },
  "rel.catalog": { es: "Catálogo completo →", en: "Full catalog →" },
  "rel.soon": { es: "Próximamente", en: "Coming soon" },
  // manifesto
  "mani.eyebrow": { es: "— 03 / Manifiesto", en: "— 03 / Manifesto" },
  "mani.title": {
    es: "Uno de los sellos independientes que impulsa el tech house emergente en México.",
    en: "One of the independent labels pushing emerging tech house in Mexico.",
  },
  "mani.body": {
    es: "Nacimos en Guadalajara para darle un espacio propio al house y al tech house hecho aquí. En apenas 01 año activos hemos producido 06 showcases, presentado a 25 artistas y llevado el sonido del sello a 02 ciudades. Somos colectivo, sello y agencia: una casa para la nueva escena electrónica mexicana.",
    en: "Born in Guadalajara to give home-grown house and tech house a place of its own. In just 01 year we've produced 06 showcases, presented 25 artists and taken our sound to 02 cities. Collective, label and agency — a home for Mexico's new electronic scene.",
  },
  "mani.year": { es: "Año activo", en: "Year active" },
  "mani.showcases": { es: "Showcases", en: "Showcases" },
  "mani.artists": { es: "Artistas", en: "Artists" },
  "mani.cities": { es: "Ciudades", en: "Cities" },
  // agenda
  "ag.eyebrow": { es: "— 04 / Noches", en: "— 04 / Nights" },
  "ag.title": { es: "Agenda en vivo", en: "Live agenda" },
  "ag.info": { es: "Info", en: "Info" },
  "ag.soon": { es: "Próximamente", en: "Coming soon" },
  "ag.tba": { es: "Por anunciar", en: "TBA" },
  // newsletter
  "nl.eyebrow": { es: "— 05 / Boletín", en: "— 05 / Newsletter" },
  "nl.title": { es: "Entérate antes que la pista.", en: "Know before the floor does." },
  "nl.desc": {
    es: "Suscríbete y recibe line-ups, locaciones secretas y preventas 48 horas antes. Sin spam, sin algoritmo.",
    en: "Subscribe for line-ups, secret locations and pre-sales 48 hours in advance. No spam, no algorithm.",
  },
  "nl.email": { es: "tu@correo.com", en: "you@email.com" },
  "nl.submit": { es: "Entrar", en: "Enter" },
  "nl.privacy": { es: "Al suscribirte aceptas nuestra política de privacidad.", en: "By subscribing you accept our privacy policy." },
  // footer
  "ft.about": {
    es: "Colectivo y sello de música electrónica. Guadalajara, Jalisco — México. Hecho a mano por la escena, para la escena.",
    en: "Collective and electronic music label. Guadalajara, Jalisco — Mexico. Handmade by the scene, for the scene.",
  },
  "ft.label": { es: "Sello", en: "Label" },
  "ft.listen": { es: "Escucha", en: "Listen" },
  "ft.contact": { es: "Contacto", en: "Contact" },
  "ft.madewith": { es: "Hecho con cariño en Guadalajara, MX", en: "Made with love in Guadalajara, MX" },
  // artist page
  "art.eyebrow": { es: "— Artista", en: "— Artist" },
  "art.rosterTag": { es: "Roster · Tölm", en: "Roster · Tölm" },
  "art.shopCta": { es: "Tienda · Boletos", en: "Shop · Tickets" },
  "art.agendaCta": { es: "Ver agenda", en: "See agenda" },
  "art.follow": { es: "Redes", en: "Socials" },
  "art.gallery": { es: "Galería", en: "Gallery" },
};

const I18nCtx = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: (k: string) => string }>({
  lang: "es",
  setLang: () => {},
  t: (k) => k,
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("es");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("tolm_lang") as Lang | null;
      if (saved === "es" || saved === "en") setLangState(saved);
    } catch {}
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("tolm_lang", l); } catch {}
  };

  const t = (k: string) => (T[k]?.[lang] ?? k);

  return <I18nCtx.Provider value={{ lang, setLang, t }}>{children}</I18nCtx.Provider>;
}

export function useI18n() {
  return useContext(I18nCtx);
}

export function LangToggle({ className = "" }: { className?: string }) {
  const { lang, setLang } = useI18n();
  return (
    <div className={`inline-flex items-center gap-1 border border-foreground/30 px-1 py-1 font-mono text-[10px] uppercase tracking-[0.2em] ${className}`}>
      <button
        onClick={() => setLang("es")}
        className={`px-2 py-1 transition ${lang === "es" ? "bg-accent text-ink" : "text-foreground/70 hover:text-accent"}`}
        aria-label="Español"
      >
        ES
      </button>
      <button
        onClick={() => setLang("en")}
        className={`px-2 py-1 transition ${lang === "en" ? "bg-accent text-ink" : "text-foreground/70 hover:text-accent"}`}
        aria-label="English"
      >
        EN
      </button>
    </div>
  );
}
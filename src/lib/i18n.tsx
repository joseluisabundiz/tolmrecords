import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "es" | "en";

type Dict = Record<string, { es: string; en: string }>;

export const T: Dict = {
  // ticker
  "ticker.label": { es: "FIRST ANNIVERSARY anunciado", en: "FIRST ANNIVERSARY announced" },
  "ticker.text": { es: "ve los boletos aquí · nothing can be us", en: "see the tickets here · nothing can be us" },
  // top bar
  "top.est": { es: "Est. 2025 — Guadalajara, MX", en: "Est. 2025 — Guadalajara, MX" },
  "top.tag": { es: "House · Tech House · Showcases", en: "House · Tech House · Showcases" },
  "top.collective": { es: "Colectivo & sello independiente", en: "Independent collective & label" },
  "top.live": { es: "● En vivo", en: "● Live" },
  // nav
  "nav.home": { es: "Inicio", en: "Home" },
  "nav.artists": { es: "Artistas", en: "Artists" },
  "nav.showcases": { es: "Showcases", en: "Showcases" },
  "nav.agenda": { es: "Agenda", en: "Agenda" },
  "nav.label": { es: "Sello", en: "Label" },
  "nav.contact": { es: "Contacto", en: "Contact" },
  "nav.about": { es: "Nosotros", en: "About" },
  "nav.roster": { es: "Ver todo el roster", en: "See full roster" },
  "nav.back": { es: "← Volver", en: "← Back" },
  // hero
  "hero.season": { es: "Vol. 006", en: "Vol. 006" },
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
  "roster.link": { es: "Ver todo el roster →", en: "See full roster →" },
  // releases
  "rel.eyebrow": { es: "— 02 / Sello", en: "— 02 / Label" },
  "rel.title1": { es: "Últimos", en: "Latest" },
  "rel.title2": { es: "lanzamientos", en: "releases" },
  "rel.catalog": { es: "Catálogo completo →", en: "Full catalog →" },
  "rel.soon": { es: "Próximamente", en: "Coming soon" },
  // manifesto
  "mani.eyebrow": { es: "— 03 / Manifiesto", en: "— 03 / Manifesto" },
  "mani.title": {
    es: "Sello independiente. Tech house desde Guadalajara.",
    en: "Independent label. Tech house from Guadalajara.",
  },
  "mani.p1": {
    es: "Tölm Records es un sello y colectivo independiente enfocado en el impulso del tech house emergente en México.",
    en: "Tölm Records is an independent label and collective focused on driving emerging tech house in Mexico.",
  },
  "mani.p2": {
    es: "Nacimos en Guadalajara con la intención de llevar el sonido del tech house a la ciudad, en un momento donde las propuestas dentro de este género eran limitadas. Fundado por Tropikos, el proyecto surge como una plataforma para desarrollar talento, crear experiencias y construir una identidad dentro de la escena electrónica local.",
    en: "Born in Guadalajara to bring the sound of tech house to the city at a moment when propositions within the genre were scarce. Founded by Tropikos, the project emerges as a platform to develop talent, craft experiences and build an identity within the local electronic scene.",
  },
  "mani.p3": {
    es: "En poco tiempo, Tölm se ha consolidado como un espacio donde convergen artistas, música y comunidad, apostando por una curaduría sólida y una visión clara del sonido.",
    en: "In a short time, Tölm has become a space where artists, music and community converge, betting on solid curation and a clear vision of the sound.",
  },
  "mani.p4": {
    es: "Somos colectivo, sello y agencia: una casa para la nueva escena electrónica mexicana.",
    en: "We are collective, label and agency — a home for Mexico's new electronic scene.",
  },
  "mani.year": { es: "Año activo", en: "Year active" },
  "mani.showcases": { es: "Showcases", en: "Showcases" },
  "mani.events": { es: "Eventos", en: "Events" },
  "mani.artists": { es: "Artistas", en: "Artists" },
  "mani.cities": { es: "Ciudades", en: "Cities" },
  // about
  "about.mission.t": { es: "Misión", en: "Mission" },
  "about.mission.b": {
    es: "Impulsar el crecimiento de la escena electrónica mediante la creación de experiencias, plataformas y oportunidades para artistas emergentes, con un enfoque claro en el sonido tech house.",
    en: "Drive the growth of the electronic scene by creating experiences, platforms and opportunities for emerging artists, with a clear focus on the tech house sound.",
  },
  "about.vision.t": { es: "Visión", en: "Vision" },
  "about.vision.b": {
    es: "Posicionar a Tölm Records como un referente del tech house en México y expandir su presencia a nuevas ciudades y mercados.",
    en: "Position Tölm Records as a benchmark of tech house in Mexico and expand its presence to new cities and markets.",
  },
  "about.values.t": { es: "Valores", en: "Values" },
  "about.values.1": { es: "Curaduría musical", en: "Musical curation" },
  "about.values.2": { es: "Identidad artística", en: "Artistic identity" },
  "about.values.3": { es: "Comunidad", en: "Community" },
  "about.values.4": { es: "Evolución constante", en: "Constant evolution" },
  "about.seek.t": { es: "Qué buscamos", en: "What we seek" },
  "about.seek.1": { es: "Desarrollar talento emergente", en: "Develop emerging talent" },
  "about.seek.2": { es: "Crear experiencias auténticas", en: "Create authentic experiences" },
  "about.seek.3": { es: "Consolidar una escena local fuerte", en: "Build a strong local scene" },
  "about.diff.t": { es: "Qué nos hace diferentes", en: "What makes us different" },
  "about.diff.1": { es: "Enfoque en el sonido, no solo en eventos", en: "Focused on sound, not just events" },
  "about.diff.2": { es: "Selección musical cuidada", en: "Carefully curated music selection" },
  "about.diff.3": { es: "Identidad estética y sonora consistente", en: "Consistent aesthetic and sonic identity" },
  // agenda
  "ag.eyebrow": { es: "— 04 / Noches", en: "— 04 / Nights" },
  "ag.title": { es: "Agenda en vivo", en: "Live agenda" },
  "ag.info": { es: "Info", en: "Info" },
  "ag.soon": { es: "Próximamente", en: "Coming soon" },
  "ag.prereg": { es: "1er Aniversario — boletos", en: "1st Anniversary — tickets" },
  "ag.preregOpen": { es: "★ Boletos disponibles", en: "★ Tickets available" },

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
  "ft.brands": { es: "Marcas con las que hemos trabajado", en: "Brands we've worked with" },
  "ft.clubs": { es: "Clubs con los que hemos colaborado", en: "Clubs we've collaborated with" },
  "ft.madewith": { es: "Hecho con cariño en Guadalajara, MX", en: "Made with love in Guadalajara, MX" },
  "ft.powered": { es: "POWERED BY: TÖLM RECORDS", en: "POWERED BY: TÖLM RECORDS" },
  "ft.rights": { es: "Todos los derechos reservados", en: "All rights reserved" },
  "ft.privacy": { es: "Aviso de Privacidad", en: "Privacy Notice" },
  // contact
  "contact.title": { es: "Bookings & demos.", en: "Bookings & demos." },
  "contact.desc": {
    es: "Escríbenos para bookings, demos y colaboraciones. Síguenos en nuestras redes.",
    en: "Write us for bookings, demos and collaborations. Follow us on our socials.",
  },
  // showcases callout
  "sc.watch.eyebrow": { es: "— Archivo en vivo", en: "— Live archive" },
  "sc.watch.title": { es: "Mira nuestros showcases", en: "Watch our showcases" },
  "sc.watch.desc": {
    es: "Cada noche que hemos construido. Line-ups, venues y galería de todos los capítulos.",
    en: "Every night we have built. Line-ups, venues and gallery of all the chapters.",
  },
  "sc.watch.cta": { es: "Ver todos los showcases →", en: "See all showcases →" },
  // videos
  "vid.eyebrow": { es: "— 05 / Video", en: "— 05 / Video" },
  "vid.title": { es: "Video", en: "Video" },
  "vid.desc": {
    es: "Sets grabados en nuestros showcases y radio. Da click para verlos completos, con audio, en nuestra sección de videos.",
    en: "Sets recorded at our showcases and radio. Click to watch them in full, with sound, in our videos section.",
  },
  "vid.watch": { es: "Ver en YouTube", en: "Watch on YouTube" },
  "vid.muted": { es: "Sin audio · click para ver", en: "Muted · click to watch" },
  "vid.all": { es: "Ver canal completo →", en: "See full channel →" },
  "vid.page.desc": {
    es: "Todos nuestros sets en video: showcases, radio y sesiones B2B. Da click en cualquiera para reproducirlo aquí mismo.",
    en: "All our video sets: showcases, radio and B2B sessions. Click any of them to play it right here.",
  },
  "vid.play": { es: "Reproducir", en: "Play" },
  "vid.featured": { es: "Destacado", en: "Featured" },
  "vid.seeAll": { es: "Ver todos los videos →", en: "See all videos →" },
  "nav.write": { es: "Escríbenos :)", en: "Write to us :)" },
  "nav.video": { es: "Video", en: "Video" },
  "nav.menu": { es: "Menú", en: "Menu" },
  // privacy
  "pr.title": { es: "Aviso de Privacidad", en: "Privacy Notice" },
  "pr.intro": {
    es: "Tölm Records, con domicilio en Guadalajara, Jalisco, México, es responsable del uso y protección de sus datos personales, y al respecto le informamos lo siguiente:",
    en: "Tölm Records, based in Guadalajara, Jalisco, Mexico, is responsible for the use and protection of your personal data. We inform you of the following:",
  },
  "pr.s1.t": { es: "Datos personales que recabamos", en: "Personal data we collect" },
  "pr.s1.b": {
    es: "Podemos recabar los siguientes datos personales: nombre, correo electrónico, información de contacto y material musical enviado (en caso de demos).",
    en: "We may collect the following personal data: name, email, contact information and submitted music material (for demos).",
  },
  "pr.s2.t": { es: "Finalidad del tratamiento", en: "Purpose of processing" },
  "pr.s2.b": {
    es: "Los datos personales que recabamos serán utilizados para: evaluación de demos musicales, contacto para bookings o colaboraciones, comunicación relacionada con nuestros servicios y eventos, y atención a solicitudes o mensajes.",
    en: "The personal data collected will be used for: evaluation of music demos, contact for bookings or collaborations, communication regarding our services and events, and handling requests or messages.",
  },
  "pr.s3.t": { es: "Uso de la información", en: "Use of information" },
  "pr.s3.b": {
    es: "Sus datos no serán compartidos con terceros sin su consentimiento, salvo cuando sea necesario para cumplir obligaciones legales.",
    en: "Your data will not be shared with third parties without your consent, except when required to comply with legal obligations.",
  },
  "pr.s4.t": { es: "Protección de datos", en: "Data protection" },
  "pr.s4.b": {
    es: "Tölm Records implementa medidas de seguridad administrativas, técnicas y físicas para proteger sus datos personales contra daño, pérdida o uso no autorizado.",
    en: "Tölm Records implements administrative, technical and physical security measures to protect your personal data against damage, loss or unauthorized use.",
  },
  "pr.s5.t": { es: "Derechos ARCO", en: "ARCO rights" },
  "pr.s5.b": {
    es: "Usted tiene derecho a: acceder a sus datos personales, rectificarlos, cancelarlos u oponerse a su uso. Para ejercer estos derechos, escriba a info@tolmrecords.com.",
    en: "You have the right to: access your personal data, rectify it, cancel it or object to its use. To exercise these rights, write to info@tolmrecords.com.",
  },
  "pr.s6.t": { es: "Cambios al aviso de privacidad", en: "Changes to this notice" },
  "pr.s6.b": {
    es: "Nos reservamos el derecho de modificar este aviso en cualquier momento. Las modificaciones estarán disponibles en nuestro sitio web.",
    en: "We reserve the right to modify this notice at any time. Modifications will be available on our website.",
  },
  "pr.updated": { es: "Última actualización: 2026", en: "Last updated: 2026" },
  // artist page
  "art.eyebrow": { es: "— Artista", en: "— Artist" },
  "art.rosterTag": { es: "Roster · Tölm", en: "Roster · Tölm" },
  "art.contactCta": { es: "Contacto", en: "Contact" },
  "art.agendaCta": { es: "Ver agenda", en: "See agenda" },
  "art.follow": { es: "Redes", en: "Socials" },
  "art.gallery": { es: "Galería", en: "Gallery" },
  // showcases page
  "sc.archive": { es: "— Archivo", en: "— Archive" },
  "sc.title1": { es: "Nuestros", en: "Our" },
  "sc.title2": { es: "showcases", en: "showcases" },
  "sc.desc": {
    es: "Cada noche que ha construido a Tölm Records. Line-ups, venues y la memoria de una escena que crece con cada capítulo.",
    en: "Every night that has built Tölm Records. Line-ups, venues and the memory of a scene that grows with each chapter.",
  },
  "sc.lineup": { es: "Line-up", en: "Line-up" },
  "sc.gallery": { es: "Galería", en: "Gallery" },
  "sc.cta.next": { es: "¿Vienes al siguiente?", en: "Coming to the next one?" },
  // roster page
  "rp.eyebrow": { es: "— Roster", en: "— Roster" },
  "rp.title": { es: "Roster completo", en: "Full roster" },
  "rp.desc": {
    es: "Los artistas que dan forma al sonido Tölm. Selecciona a un artista para conocer su biografía, redes y galería.",
    en: "The artists shaping the Tölm sound. Select an artist to explore their bio, socials and gallery.",
  },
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
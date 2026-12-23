import html from "@/assets/nuevo.html?raw";
import meta from "@/lib/nuevo-meta.json";

const SITE = "https://www.tolmrecords.com";
const BASE_TITLE = "Tölm Records";
const BASE_DESC =
  "Tölm Records: sello y colectivo de tech house y house en Guadalajara, México. Roster de DJs, showcases, videos y bookings.";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

type Seo = { path: string; title: string; description: string; h1?: string; type?: string; noindex?: boolean };

export function seoFor(path: string): Seo | null {
  if (path === "/") return { path, title: BASE_TITLE, description: BASE_DESC };
  if (path === "/roster")
    return {
      path,
      title: "Roster — Tölm Records",
      description:
        "Los DJs y productores de Tölm Records: tech house y house desde Guadalajara, México. Conoce al roster completo, sus redes y bookings.",
      h1: "Roster de Tölm Records — DJs de tech house en Guadalajara",
    };
  if (path === "/showcases")
    return {
      path,
      title: "Showcases — Tölm Records",
      description:
        "Archivo de showcases de Tölm Records en Guadalajara: line-ups, fotos y videos de cada noche de tech house.",
      h1: "Showcases de Tölm Records — noches de tech house en Guadalajara",
    };
  if (path === "/videos")
    return {
      path,
      title: "Videos — Tölm Records",
      description:
        "Sets, aftermovies y sesiones de Tölm Records en video. Tech house y house desde Guadalajara, México.",
      h1: "Videos de Tölm Records",
    };
  if (path === "/aviso-privacidad")
    return {
      path,
      title: "Aviso de Privacidad — Tölm Records",
      description: "Aviso de privacidad de Tölm Records: uso y protección de datos personales.",
      h1: "Aviso de privacidad — Tölm Records",
    };
  let m = path.match(/^\/artistas\/([^/]+)$/);
  if (m) {
    const a = (meta.artists as Record<string, { name: string; genre: string; desc: string }>)[m[1]];
    if (!a) return null;
    const name = a.name.charAt(0) + a.name.slice(1).toLowerCase();
    return {
      path,
      title: `${a.name} — ${a.genre} · Tölm Records`,
      description: `${a.name}, ${a.genre} en Tölm Records (Guadalajara, México). ${a.desc}`.slice(0, 300),
      h1: `${name} — ${a.genre} · Tölm Records`,
      type: "profile",
    };
  }
  m = path.match(/^\/showcases\/([^/]+)$/);
  if (m) {
    const s = (meta.showcases as Record<string, { title: string; venue: string; city: string; date: string; desc: string }>)[m[1]];
    if (!s) return null;
    return {
      path,
      title: `${s.title} — Showcase ${s.date} · Tölm Records`,
      description: `${s.title} en ${s.venue}, ${s.city} (${s.date}). ${s.desc}`.slice(0, 300),
      h1: `${s.title} — ${s.venue}, ${s.city}`,
    };
  }
  return null;
}

export function renderPage(path: string): Response {
  const seo = seoFor(path);
  if (!seo) return new Response("Not found", { status: 404, headers: { "content-type": "text/plain; charset=utf-8" } });
  const url = SITE + (seo.path === "/" ? "/" : seo.path);
  const t = esc(seo.title);
  const d = esc(seo.description);
  let out = html
    .replace(/<title>[^<]*<\/title>/, `<title>${t}</title>`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${d}">`)
    .replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${url}">`)
    .replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${url}">`)
    .replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${t}">`)
    .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${d}">`)
    .replace(/<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${t}">`)
    .replace(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${d}">`)
    .replace(/<meta property="og:type" content="[^"]*">/, `<meta property="og:type" content="${seo.type ?? "website"}">`);
  if (seo.h1) out = out.replace(/(<h1 class="h1sr">)[^<]*/, `$1${esc(seo.h1)}`);
  return new Response(out, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "public, max-age=0, s-maxage=300, stale-while-revalidate=86400",
      "x-robots-tag": "index, follow",
    },
  });
}

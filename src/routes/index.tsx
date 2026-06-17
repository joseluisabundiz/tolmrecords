import { createFileRoute } from "@tanstack/react-router";
import heroImg from "@/assets/hero-studio.jpg";
import vinylImg from "@/assets/vinyl.jpg";
import artist1 from "@/assets/artist-1.jpg";
import artist2 from "@/assets/artist-2.jpg";
import artist3 from "@/assets/artist-3.jpg";
import release1 from "@/assets/release-1.jpg";
import release2 from "@/assets/release-2.jpg";
import release3 from "@/assets/release-3.jpg";
import release4 from "@/assets/release-4.jpg";
import logoAsset from "@/assets/tolm-logo.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tölm Records — Colectivo y sello de música electrónica en Guadalajara" },
      { name: "description", content: "Tölm Records es un colectivo y sello de música electrónica con sede en Guadalajara. Showcases, talento emergente y sonidos de house a techno." },
      { property: "og:title", content: "Tölm Records" },
      { property: "og:description", content: "Showcases, talento emergente y sonidos del house al techno desde Guadalajara." },
    ],
  }),
  component: Index,
});

const NAV = [
  { label: "Artistas", href: "#artistas" },
  { label: "Showcases", href: "#showcases" },
  { label: "Agenda", href: "#agenda" },
  { label: "Sello", href: "#sello" },
  { label: "Contacto", href: "#contacto" },
];

const ARTISTS = [
  { name: "KAEL VOSS", genre: "Deep House / Melodic", img: artist1 },
  { name: "NOVA SAINT", genre: "Techno / Hypnotic", img: artist2 },
  { name: "ATL.AS", genre: "House / Breakbeat", img: artist3 },
];

const RELEASES = [
  { n: "TLM·004", title: "Hollow Machines EP", artist: "Kael Voss", year: "2026", img: release1 },
  { n: "TLM·003", title: "Red Pine Moon", artist: "Lior Vance", year: "2026", img: release2 },
  { n: "TLM·002", title: "Signal / Noise", artist: "ATL.AS", year: "2025", img: release3 },
  { n: "TLM·001", title: "Pour Over Black", artist: "Nova Saint", year: "2025", img: release4 },
];

const SHOWS = [
  { date: "12 · JUL", city: "Guadalajara", venue: "Patio Salesianos · Showcase 004", status: "Tickets" },
  { date: "27 · JUL", city: "Guadalajara", venue: "Bar Américas · b2b Night", status: "Tickets" },
  { date: "09 · AGO", city: "CDMX", venue: "Departamento · Tölm invita", status: "Pocas" },
  { date: "23 · AGO", city: "Monterrey", venue: "Café Iguana · Showcase 005", status: "Tickets" },
  { date: "06 · SEP", city: "Guadalajara", venue: "Locación secreta · Open Air", status: "Sold out" },
];

function Index() {
  return (
    <main className="grain min-h-screen bg-background text-foreground">
      {/* Top utility bar */}
      <div className="border-b border-foreground/15 bg-background">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground/70">
          <span>Est. 2014 — Independiente</span>
          <div className="hidden gap-6 md:flex">
            <span>EU · LATAM · UK</span>
            <span>Tienda abierta · Envíos mundiales</span>
          </div>
          <span className="text-accent">● Live</span>
        </div>
      </div>

      {/* Nav */}
      <header className="sticky top-0 z-50 border-b border-foreground/15 bg-background/85 backdrop-blur">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4">
          <a href="#top" className="flex items-center gap-3">
            <span className="inline-block h-3 w-3 rounded-full bg-accent" />
            <span className="font-display text-xl tracking-tight">TOLM<span className="text-accent">·</span>RECORDS</span>
          </a>
          <nav className="hidden gap-8 md:flex">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/80 transition hover:text-accent">
                {n.label}
              </a>
            ))}
          </nav>
          <a
            href="#tienda"
            className="hidden rounded-none border border-foreground bg-foreground px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] text-background transition hover:bg-accent hover:border-accent md:inline-block"
          >
            Tienda
          </a>
        </div>
      </header>

      {/* HERO */}
      <section id="top" className="relative overflow-hidden border-b border-foreground/15">
        <div className="mx-auto grid max-w-[1400px] grid-cols-12 gap-6 px-6 pb-16 pt-12 md:pt-20">
          <div className="col-span-12 lg:col-span-7">
            <p className="mb-6 font-mono text-xs uppercase tracking-[0.22em] text-foreground/60">
              Vol. XII — Catálogo de invierno
            </p>
            <h1 className="font-display text-[14vw] leading-[0.85] tracking-tight md:text-[9vw] lg:text-[8.2rem]">
              SONIDO<br />
              <span className="text-accent">CRUDO.</span><br />
              EDICIONES<br />
              LIMITADAS.
            </h1>
            <div className="mt-8 flex max-w-xl flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <p className="text-base text-foreground/75 md:text-lg">
                Tolm Records es un sello independiente que prensa vinilo, organiza noches y firma artistas que no caben en la radio.
              </p>
              <a href="#lanzamientos" className="group inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em]">
                <span className="border-b border-foreground pb-1 transition group-hover:border-accent group-hover:text-accent">
                  Escuchar el catálogo
                </span>
                <span className="transition group-hover:translate-x-1 group-hover:text-accent">→</span>
              </a>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-foreground">
              <img
                src={heroImg}
                alt="Productor en estudio analógico"
                width={1600}
                height={1200}
                className="h-full w-full object-cover opacity-90"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-cream">
                <span>Studio · Bloc 4</span>
                <span>N 40.41° / W 3.70°</span>
              </div>
              {/* spinning vinyl badge */}
              <div className="absolute -bottom-10 -right-10 hidden h-40 w-40 animate-spin-slow rounded-full bg-accent md:block">
                <div className="flex h-full w-full items-center justify-center">
                  <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-cream">
                    NUEVO · TLM·024 · ESCUCHAR · AHORA ·
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Ticker */}
        <div className="border-y border-foreground/15 bg-foreground py-4 text-background overflow-hidden">
          <div className="flex w-max animate-ticker gap-12 font-display text-3xl uppercase tracking-tight md:text-5xl">
            {Array.from({ length: 2 }).map((_, k) => (
              <div key={k} className="flex gap-12">
                <span>Tolm Records</span><span className="text-accent">★</span>
                <span>Press · Cut · Play</span><span className="text-accent">★</span>
                <span>Edición Limitada</span><span className="text-accent">★</span>
                <span>Vinyl Only</span><span className="text-accent">★</span>
                <span>Desde 2014</span><span className="text-accent">★</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ARTISTAS */}
      <section id="artistas" className="border-b border-foreground/15">
        <div className="mx-auto max-w-[1400px] px-6 py-24">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-foreground/60">— 01 / Roster</p>
              <h2 className="mt-2 font-display text-5xl tracking-tight md:text-7xl">Nuestro roster</h2>
            </div>
            <a href="#" className="hidden font-mono text-xs uppercase tracking-[0.2em] text-foreground/80 hover:text-accent md:block">
              Ver todos →
            </a>
          </div>

          <div className="grid grid-cols-1 gap-px bg-foreground/15 md:grid-cols-3">
            {ARTISTS.map((a, i) => (
              <a key={a.name} href="#" className="group relative block bg-background p-6">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-foreground">
                  <img
                    src={a.img}
                    alt={a.name}
                    width={800}
                    height={1000}
                    loading="lazy"
                    className="h-full w-full object-cover grayscale transition duration-700 group-hover:grayscale-0 group-hover:scale-[1.02]"
                  />
                  <span className="absolute left-3 top-3 bg-accent px-2 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-cream">
                    0{i + 1}
                  </span>
                </div>
                <div className="mt-4 flex items-end justify-between">
                  <div>
                    <h3 className="font-display text-2xl tracking-tight">{a.name}</h3>
                    <p className="mt-1 font-mono text-xs uppercase tracking-[0.18em] text-foreground/60">{a.genre}</p>
                  </div>
                  <span className="font-mono text-xs text-foreground/60 transition group-hover:text-accent">→</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* LANZAMIENTOS */}
      <section id="lanzamientos" className="border-b border-foreground/15 bg-foreground text-background">
        <div className="mx-auto max-w-[1400px] px-6 py-24">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-background/60">— 02 / Catálogo</p>
              <h2 className="mt-2 font-display text-5xl tracking-tight md:text-7xl">
                Últimos <span className="text-accent">lanzamientos</span>
              </h2>
            </div>
            <a href="#" className="hidden font-mono text-xs uppercase tracking-[0.2em] text-background/70 hover:text-accent md:block">
              Catálogo completo →
            </a>
          </div>

          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {RELEASES.map((r) => (
              <article key={r.n} className="group">
                <div className="relative aspect-square overflow-hidden bg-background/10">
                  <img
                    src={r.img}
                    alt={`${r.title} — ${r.artist}`}
                    width={800}
                    height={800}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <button className="absolute inset-0 flex items-center justify-center opacity-0 transition group-hover:opacity-100">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-accent text-cream">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                    </span>
                  </button>
                </div>
                <div className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-background/60">
                  <span>{r.n}</span><span>{r.year}</span>
                </div>
                <h3 className="mt-1 font-display text-xl leading-tight tracking-tight">{r.title}</h3>
                <p className="text-sm text-background/70">{r.artist}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SELLO / MANIFIESTO */}
      <section id="sello" className="border-b border-foreground/15">
        <div className="mx-auto grid max-w-[1400px] grid-cols-12 gap-6 px-6 py-24">
          <div className="col-span-12 md:col-span-5">
            <div className="aspect-square w-full overflow-hidden bg-foreground">
              <img src={vinylImg} alt="Vinilo encendido" width={1024} height={1024} loading="lazy" className="h-full w-full object-cover" />
            </div>
          </div>
          <div className="col-span-12 md:col-span-7 md:pl-8">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-foreground/60">— 03 / Manifiesto</p>
            <h2 className="mt-2 font-display text-5xl leading-[0.95] tracking-tight md:text-7xl">
              Prensamos lo que la radio <span className="text-accent">no toca.</span>
            </h2>
            <p className="mt-8 max-w-xl text-lg text-foreground/75">
              Desde 2014 publicamos discos en tirajes cortos, con arte impreso a mano y maestros de corte hechos en analógico. No buscamos hits — buscamos cuerpos que vibren.
            </p>

            <dl className="mt-12 grid grid-cols-2 gap-8 md:grid-cols-4">
              {[
                ["12", "Años activos"],
                ["48", "Referencias"],
                ["19", "Artistas"],
                ["31", "Países"],
              ].map(([n, l]) => (
                <div key={l} className="border-t border-foreground/30 pt-3">
                  <dt className="font-display text-4xl text-accent md:text-5xl">{n}</dt>
                  <dd className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-foreground/70">{l}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* AGENDA */}
      <section id="agenda" className="border-b border-foreground/15">
        <div className="mx-auto max-w-[1400px] px-6 py-24">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-foreground/60">— 04 / Noches</p>
              <h2 className="mt-2 font-display text-5xl tracking-tight md:text-7xl">Agenda en vivo</h2>
            </div>
          </div>

          <ul className="divide-y divide-foreground/20 border-y border-foreground/30">
            {SHOWS.map((s) => {
              const soldOut = s.status === "Sold out";
              return (
                <li key={s.date + s.city} className="group grid grid-cols-12 items-center gap-4 py-6 transition hover:bg-foreground hover:text-background">
                  <span className="col-span-3 font-display text-2xl tracking-tight md:col-span-2 md:text-3xl pl-2">
                    {s.date}
                  </span>
                  <span className="col-span-4 font-display text-2xl tracking-tight md:col-span-3 md:text-3xl">
                    {s.city}
                  </span>
                  <span className="col-span-5 font-mono text-xs uppercase tracking-[0.18em] text-foreground/70 group-hover:text-background/70 md:col-span-5">
                    {s.venue}
                  </span>
                  <span className="col-span-12 text-right md:col-span-2 pr-2">
                    <span
                      className={`inline-block border px-3 py-2 font-mono text-[11px] uppercase tracking-[0.2em] ${
                        soldOut
                          ? "border-foreground/30 text-foreground/40 group-hover:border-background/30 group-hover:text-background/40"
                          : "border-foreground bg-accent text-cream group-hover:bg-cream group-hover:text-foreground group-hover:border-cream"
                      }`}
                    >
                      {s.status}
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section id="contacto" className="bg-accent text-cream">
        <div className="mx-auto grid max-w-[1400px] grid-cols-12 gap-6 px-6 py-24">
          <div className="col-span-12 md:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-cream/80">— 05 / Boletín</p>
            <h2 className="mt-2 font-display text-5xl leading-[0.95] tracking-tight md:text-7xl">
              Primero el vinilo,<br /> después la calle.
            </h2>
            <p className="mt-6 max-w-md text-cream/90">
              Suscríbete y recibe las preventas 48 horas antes. Sin spam, sin algoritmo.
            </p>
          </div>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="col-span-12 flex flex-col gap-3 md:col-span-6 md:items-end md:justify-end"
          >
            <div className="flex w-full border border-cream bg-transparent">
              <input
                type="email"
                required
                placeholder="tu@correo.com"
                className="flex-1 bg-transparent px-4 py-4 font-mono text-sm text-cream placeholder:text-cream/50 outline-none"
              />
              <button
                type="submit"
                className="border-l border-cream bg-cream px-6 font-mono text-xs uppercase tracking-[0.22em] text-foreground transition hover:bg-foreground hover:text-cream"
              >
                Entrar
              </button>
            </div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-cream/70">
              Al suscribirte aceptas nuestra política de privacidad.
            </p>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-foreground text-background">
        <div className="mx-auto grid max-w-[1400px] grid-cols-12 gap-6 px-6 py-16">
          <div className="col-span-12 md:col-span-5">
            <a href="#top" className="flex items-center gap-3">
              <span className="inline-block h-3 w-3 rounded-full bg-accent" />
              <span className="font-display text-2xl tracking-tight">TOLM<span className="text-accent">·</span>RECORDS</span>
            </a>
            <p className="mt-6 max-w-sm text-sm text-background/70">
              Sello discográfico independiente. Calle Mayor 24, Madrid. Hecho con cariño y un par de pre-amps.
            </p>
          </div>

          <div className="col-span-6 md:col-span-2">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-background/60">Sello</h4>
            <ul className="mt-4 space-y-2 font-display text-lg">
              <li><a href="#artistas" className="hover:text-accent">Artistas</a></li>
              <li><a href="#lanzamientos" className="hover:text-accent">Catálogo</a></li>
              <li><a href="#agenda" className="hover:text-accent">Agenda</a></li>
            </ul>
          </div>
          <div className="col-span-6 md:col-span-2">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-background/60">Tienda</h4>
            <ul className="mt-4 space-y-2 font-display text-lg">
              <li><a href="#" className="hover:text-accent">Vinilo</a></li>
              <li><a href="#" className="hover:text-accent">Cassette</a></li>
              <li><a href="#" className="hover:text-accent">Merch</a></li>
            </ul>
          </div>
          <div className="col-span-12 md:col-span-3">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-background/60">Contacto</h4>
            <ul className="mt-4 space-y-2 text-sm text-background/80">
              <li>demos@tolmrecords.com</li>
              <li>booking@tolmrecords.com</li>
              <li className="flex gap-3 pt-2 font-mono text-xs uppercase tracking-[0.2em]">
                <a href="#" className="hover:text-accent">IG</a>
                <a href="#" className="hover:text-accent">BC</a>
                <a href="#" className="hover:text-accent">SP</a>
                <a href="#" className="hover:text-accent">YT</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-background/15">
          <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5 font-mono text-[11px] uppercase tracking-[0.2em] text-background/60">
            <span>© {new Date().getFullYear()} Tolm Records</span>
            <span>Prensado con amor en EU</span>
          </div>
        </div>
      </footer>
    </main>
  );
}

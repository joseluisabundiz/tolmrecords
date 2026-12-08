import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";

import { supabase } from "@/integrations/supabase/client";
import introMascot from "@/assets/intro-mascot.png.asset.json";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/demos")({
  head: () => ({
    meta: [
      { title: "Demos — Tölm Records" },
      { name: "description", content: "Envía tu música House y Tech House a Tölm Records. Sube tus demos en WAV o MP3 320." },
      { property: "og:title", content: "Demos — Tölm Records" },
      { property: "og:description", content: "Mándanos tu música: demos de House y Tech House para Tölm Records." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DemosPage,
});

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const MAX_FILES = 10;
const MAX_BYTES = 50 * 1024 * 1024;
const OK_EXT = /\.(wav|mp3)$/i;

type YesNo = "" | "si" | "no";

const COPY = {
  es: {
    eyebrow: "— Demos",
    t1: "Mándanos",
    t2: "tu música",
    intro:
      "Si haces house o tech house y quieres que lo escuchemos, este es el lugar. Súbelo, cuéntanos quién eres y nos ponemos los audífonos. Si encaja con lo que estamos construyendo, te escribimos.",
    artist: "¿Tu nombre artístico?",
    email: "¿A qué correo te escribimos?",
    instagram: "¿Cuál es tu Instagram?",
    type: "¿Es demo o promo?",
    samples: "¿Lleva samples?",
    cleared: "¿Ya están liberados?",
    ai: "¿Lleva voces generadas con IA?",
    exclusive: "¿Es exclusivo para Tölm Records?",
    yes: "Sí",
    no: "No",
    upload: "Tu música",
    note: "WAV o MP3 320 · hasta 10 archivos · 50 MB cada uno · con título del track y nombre de artista en el nombre del archivo",
    drop: "Suelta tus tracks aquí :)",
    dropSub: "o toca para elegirlos",
    remove: "Quitar",
    about: "Cuéntanos de ti",
    aboutHint: "Quién eres, de dónde vienes, links a tu música…",
    submit: "Enviar mi demo",
    sending: "Subiendo…",
    required: "Falta este dato",
    badEmail: "Escribe un correo válido",
    noFiles: "Sube al menos un archivo",
    badFile: "Solo WAV o MP3, máximo 50 MB por archivo",
    tooMany: `Máximo ${MAX_FILES} archivos`,
    error: "Algo salió mal al enviar. Intenta de nuevo.",
    doneTitle: "¡Recibido!",
    success: "Gracias por mandarnos tu música. Si encaja, te escribimos.",
    another: "Enviar otro demo",
    privacyPre: "Al enviar aceptas nuestro",
    privacy: "Aviso de Privacidad",
  },
  en: {
    eyebrow: "— Demos",
    t1: "Send us",
    t2: "your music",
    intro:
      "If you make house or tech house and want us to hear it, this is the place. Upload it, tell us who you are and we'll put the headphones on. If it fits what we're building, we'll write you back.",
    artist: "Your artist name?",
    email: "Where can we write you?",
    instagram: "What's your Instagram?",
    type: "Is it a demo or a promo?",
    samples: "Does it have samples?",
    cleared: "Are they cleared?",
    ai: "Does it have AI-generated vocals?",
    exclusive: "Is it exclusive to Tölm Records?",
    yes: "Yes",
    no: "No",
    upload: "Your music",
    note: "WAV or 320 MP3 · up to 10 files · 50 MB each · track title and artist name in the file name",
    drop: "Drop your tracks here :)",
    dropSub: "or tap to choose them",
    remove: "Remove",
    about: "Tell us about you",
    aboutHint: "Who you are, where you're from, links to your music…",
    submit: "Send my demo",
    sending: "Uploading…",
    required: "This field is required",
    badEmail: "Enter a valid email",
    noFiles: "Upload at least one file",
    badFile: "WAV or MP3 only, 50 MB max per file",
    tooMany: `${MAX_FILES} files max`,
    error: "Something went wrong. Please try again.",
    doneTitle: "Received!",
    success: "Thanks for sending us your music. If it fits, we'll write you back.",
    another: "Send another demo",
    privacyPre: "By submitting you accept our",
    privacy: "Privacy Notice",
  },
};

type Field = "artista" | "email" | "tipo" | "samples" | "cleared" | "ai" | "exclusivo" | "files";

function DemosPage() {
  const { lang } = useI18n();
  const c = COPY[lang];
  const [artista, setArtista] = useState("");
  const [email, setEmail] = useState("");
  const [tipo, setTipo] = useState("");
  const [samples, setSamples] = useState<YesNo>("");
  const [cleared, setCleared] = useState<YesNo>("");
  const [ai, setAi] = useState<YesNo>("");
  const [exclusivo, setExclusivo] = useState<YesNo>("");
  const [instagram, setInstagram] = useState("");
  const [acerca, setAcerca] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [drag, setDrag] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [progress, setProgress] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const addFiles = (list: FileList | null) => {
    if (!list) return;
    const incoming = Array.from(list);
    const bad = incoming.some((f) => !OK_EXT.test(f.name) || f.size > MAX_BYTES);
    const good = incoming.filter((f) => OK_EXT.test(f.name) && f.size <= MAX_BYTES);
    const merged = [...files, ...good].slice(0, MAX_FILES);
    setFiles(merged);
    const over = files.length + good.length > MAX_FILES;
    setErrors((e) => {
      const next = { ...e };
      if (bad) next.files = c.badFile;
      else if (over) next.files = c.tooMany;
      else delete next.files;
      return next;
    });
  };

  const validate = () => {
    const e: Partial<Record<Field, string>> = {};
    if (!artista.trim()) e.artista = c.required;
    if (!email.trim()) e.email = c.required;
    else if (!EMAIL_RE.test(email.trim())) e.email = c.badEmail;
    if (!tipo) e.tipo = c.required;
    if (!samples) e.samples = c.required;
    if (samples === "si" && !cleared) e.cleared = c.required;
    if (!ai) e.ai = c.required;
    if (!exclusivo) e.exclusivo = c.required;
    if (files.length === 0) e.files = c.noFiles;
    return e;
  };

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (status === "loading") return;
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length) return;

    setStatus("loading");
    setProgress(0);
    const folder = `envios/${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const paths: string[] = [];
    for (const [i, f] of files.entries()) {
      const safe = f.name.replace(/[^\w.\- ]+/g, "_");
      const path = `${folder}/${i + 1}-${safe}`;
      const { error } = await supabase.storage.from("demos").upload(path, f, {
        contentType: f.type || (/\.wav$/i.test(f.name) ? "audio/wav" : "audio/mpeg"),
      });
      if (error) {
        setStatus("error");
        return;
      }
      paths.push(path);
      setProgress(Math.round(((i + 1) / files.length) * 100));
    }

    const ig = instagram.trim().replace(/^@/, "");
    const { error } = await supabase.from("demo_submissions").insert({
      artista: artista.trim(),
      email: email.trim().toLowerCase(),
      tipo,
      contiene_samples: samples === "si",
      samples_liberados: samples === "si" ? cleared === "si" : null,
      voces_ia: ai === "si",
      exclusivo: exclusivo === "si",
      instagram: ig || null,
      acerca: acerca.trim() || null,
      archivos: paths,
    });
    setStatus(error ? "error" : "success");
  };

  const reset = () => {
    setArtista(""); setEmail(""); setTipo(""); setSamples(""); setCleared("");
    setAi(""); setExclusivo(""); setInstagram(""); setAcerca(""); setFiles([]);
    setErrors({}); setStatus("idle");
  };

  const q = "block font-display text-2xl leading-tight tracking-tight md:text-3xl";
  const line = (bad?: string) =>
    `mt-2 w-full border-0 border-b-[3px] bg-transparent px-0 py-2 text-xl text-ink outline-none transition placeholder:text-ink/30 focus:border-ink md:text-2xl ${
      bad ? "border-red-600" : "border-ink/25"
    }`;
  const err = (f: Field) =>
    errors[f] ? (
      <span role="alert" className="mt-2 block font-mono text-xs font-bold uppercase tracking-[0.1em] text-red-600">
        {errors[f]}
      </span>
    ) : null;

  const pills = (f: Field, text: string, value: string, set: (v: string) => void, options: [string, string][]) => (
    <div role="radiogroup" aria-label={text}>
      <span className={q}>{text}</span>
      <div className="mt-3 flex flex-wrap gap-3">
        {options.map(([v, l]) => (
          <button
            key={v}
            type="button"
            role="radio"
            aria-checked={value === v}
            onClick={() => {
              set(v);
              setErrors((p) => ({ ...p, [f]: undefined }));
            }}
            className={`rounded-full border-2 px-7 py-2.5 font-display text-lg leading-none transition ${
              value === v
                ? "border-ink bg-ink text-accent"
                : errors[f]
                  ? "border-red-600 text-ink hover:bg-ink/10"
                  : "border-ink text-ink hover:bg-ink hover:text-accent"
            }`}
          >
            {l}
          </button>
        ))}
      </div>
      {err(f)}
    </div>
  );

  const yesNo = (f: Field, text: string, value: YesNo, set: (v: YesNo) => void) =>
    pills(f, text, value, (v) => set(v as YesNo), [["si", c.yes], ["no", c.no]]);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="border-b border-foreground/15">
        <div className="mx-auto max-w-[1400px] px-6 py-16 md:py-24">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent">{c.eyebrow}</p>
          <h1 className="mt-3 font-display text-6xl leading-[0.9] tracking-tight md:text-8xl">
            {c.t1} <span className="text-accent">{c.t2}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base text-foreground/75 md:text-lg">{c.intro}</p>
        </div>
      </section>

      <section className="bg-cream text-ink">
        <div className="mx-auto max-w-4xl px-6 py-16 md:py-24">
          {status === "success" ? (
            <div className="bg-ink px-8 py-16 text-accent md:px-14 md:py-20">
              <p className="font-display text-6xl leading-[0.9] tracking-tight md:text-8xl">{c.doneTitle}</p>
              <p className="mt-6 max-w-md text-lg text-cream/85">{c.success}</p>
              <button
                type="button"
                onClick={reset}
                className="mt-10 rounded-full border-2 border-accent px-7 py-3 font-display text-lg leading-none transition hover:bg-accent hover:text-ink"
              >
                {c.another}
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="space-y-12">
              <div className="grid gap-x-10 gap-y-10 md:grid-cols-2">
                <label className="block">
                  <span className={q}>{c.artist}</span>
                  <input value={artista} maxLength={120} onChange={(e) => setArtista(e.target.value)} className={line(errors.artista)} />
                  {err("artista")}
                </label>
                <label className="block">
                  <span className={q}>{c.email}</span>
                  <input type="email" autoComplete="email" placeholder="tu@correo.com" value={email} onChange={(e) => setEmail(e.target.value)} className={line(errors.email)} />
                  {err("email")}
                </label>
                <label className="block md:col-span-2">
                  <span className={q}>{c.instagram}</span>
                  <div className="flex items-baseline">
                    <span className="mt-2 border-b-[3px] border-ink/25 py-2 pr-1 font-display text-2xl">@</span>
                    <input value={instagram} maxLength={60} onChange={(e) => setInstagram(e.target.value)} className={line()} />
                  </div>
                </label>
              </div>

              <div className="grid gap-x-10 gap-y-10 md:grid-cols-2">
                {pills("tipo", c.type, tipo, setTipo, [["demo", "Demo"], ["promo", "Promo"]])}
                {yesNo("exclusivo", c.exclusive, exclusivo, setExclusivo)}
                {yesNo("samples", c.samples, samples, setSamples)}
                {samples === "si" ? yesNo("cleared", c.cleared, cleared, setCleared) : <div className="hidden md:block" />}
                {yesNo("ai", c.ai, ai, setAi)}
              </div>

              <div>
                <span className={q}>{c.upload}</span>
                <div
                  onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
                  onDragLeave={() => setDrag(false)}
                  onDrop={(e) => { e.preventDefault(); setDrag(false); addFiles(e.dataTransfer.files); }}
                  onClick={() => inputRef.current?.click()}
                  className={`group mt-3 cursor-pointer border-4 px-6 py-12 text-center transition ${
                    drag ? "border-ink bg-accent text-ink" : errors.files ? "border-red-600 bg-ink text-accent" : "border-ink bg-ink text-accent"
                  }`}
                >
                  <div
                    aria-hidden
                    className="relative mx-auto h-36 w-36 rounded-full border-4 border-accent md:h-44 md:w-44"
                    style={{
                      animation: `spin-disc ${drag ? 1.2 : 7}s linear infinite`,
                      background:
                        "conic-gradient(from 20deg, transparent 0 8%, rgba(255,255,255,0.10) 12%, transparent 18% 58%, rgba(255,255,255,0.10) 62%, transparent 68%), repeating-radial-gradient(circle, #0b0e0a 0 3px, #1d241a 3px 4px)",
                    }}
                  >
                    <div className="absolute inset-[30%] flex items-center justify-center rounded-full bg-accent">
                      <div
                        className="h-[62%] w-[62%] bg-ink"
                        style={{
                          WebkitMaskImage: `url(${introMascot.url})`,
                          maskImage: `url(${introMascot.url})`,
                          WebkitMaskRepeat: "no-repeat",
                          maskRepeat: "no-repeat",
                          WebkitMaskPosition: "center",
                          maskPosition: "center",
                          WebkitMaskSize: "contain",
                          maskSize: "contain",
                        }}
                      />
                    </div>
                    <span className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink" />
                  </div>
                  <p className="mt-6 font-display text-3xl leading-none tracking-tight md:text-5xl">{c.drop}</p>
                  <p className={`mt-3 text-base ${drag ? "text-ink/70" : "text-cream/70"}`}>{c.dropSub}</p>
                  <input
                    ref={inputRef}
                    type="file"
                    multiple
                    accept=".wav,.mp3,audio/wav,audio/mpeg"
                    className="hidden"
                    onClick={(e) => e.stopPropagation()}
                    onChange={(e) => { addFiles(e.target.files); e.target.value = ""; }}
                  />
                </div>
                <p className="mt-3 text-sm text-ink/60">{c.note}</p>
                {err("files")}
                {files.length > 0 && (
                  <ul className="mt-4 space-y-2">
                    {files.map((f, i) => (
                      <li key={`${f.name}-${i}`} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b-2 border-ink/15 py-2.5">
                        <span className="min-w-0 truncate font-display text-lg">
                          {f.name} <span className="font-sans text-sm text-ink/50">· {(f.size / 1024 / 1024).toFixed(1)} MB</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => setFiles((p) => p.filter((_, j) => j !== i))}
                          className="shrink-0 rounded-full border-2 border-ink px-4 py-1 font-display text-sm leading-none transition hover:bg-ink hover:text-accent"
                          disabled={status === "loading"}
                        >
                          {c.remove}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <label className="block">
                <span className={q}>{c.about}</span>
                <textarea
                  rows={4}
                  maxLength={3000}
                  value={acerca}
                  placeholder={c.aboutHint}
                  onChange={(e) => setAcerca(e.target.value)}
                  className={`${line()} resize-y`}
                />
              </label>

              <div>
                {status === "error" && (
                  <p role="alert" className="mb-4 font-mono text-xs font-bold uppercase tracking-[0.1em] text-red-600">{c.error}</p>
                )}
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="inline-flex items-center gap-4 rounded-full border-2 border-ink bg-ink px-10 py-5 font-display text-2xl leading-none text-accent transition hover:bg-transparent hover:text-ink disabled:cursor-not-allowed disabled:opacity-60 md:text-3xl"
                >
                  {status === "loading" ? `${c.sending} ${progress}%` : c.submit} <span aria-hidden>→</span>
                </button>
                <p className="mt-5 text-sm text-ink/60">
                  {c.privacyPre}{" "}
                  <Link to="/aviso-privacidad" className="font-bold text-ink underline underline-offset-2 hover:no-underline">{c.privacy}</Link>.
                </p>
              </div>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}

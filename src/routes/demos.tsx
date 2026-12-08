import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

import { supabase } from "@/integrations/supabase/client";
import { VinylDisc } from "@/components/VinylDisc";
import { DemosWord } from "@/components/DemosWord";
import { useI18n } from "@/lib/i18n";
import { DEMOS_ENABLED } from "@/lib/features";

export const Route = createFileRoute("/demos")({
  beforeLoad: () => {
    if (!DEMOS_ENABLED) throw redirect({ to: "/" });
  },
  head: () => ({
    meta: [
      { title: "Demos — Tölm Records" },
      { name: "description", content: "Envía tu música House y Tech House a Tölm Records." },
      { property: "og:title", content: "Demos — Tölm Records" },
      { property: "og:description", content: "Envía tus demos de House y Tech House a Tölm Records." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DemosPage,
});

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const MAX_FILES = 10;
const MAX_BYTES = 100 * 1024 * 1024;
const OK_EXT = /\.(wav|mp3|aif|aiff|flac|m4a|aac|ogg|opus|wma|alac|mp4)$/i;
const MIME: Record<string, string> = {
  wav: "audio/wav", mp3: "audio/mpeg", aif: "audio/aiff", aiff: "audio/aiff", flac: "audio/flac",
  m4a: "audio/mp4", aac: "audio/aac", ogg: "audio/ogg", opus: "audio/ogg", wma: "audio/x-ms-wma",
  alac: "audio/mp4", mp4: "audio/mp4",
};

type YesNo = "" | "si" | "no";

// VISTA PREVIA TEMPORAL: /demos?d=1 muestra el selector de descripciones
const DESC_OPTS: string[] = [
  "Envía tu música a Tölm Records. Recibimos house y tech house. Si encaja con nuestra línea, te contactaremos.",
  "Nothing can be us. Mándanos algo que solo pueda ser tuyo.",
  "Si suena a Tölm, mándalo.",
  "Mándanos lo que no le mandarías a nadie más.",
  "Aquí no hay fórmula. Hay groove.",
  "Tu música, sin filtro. La escuchamos toda.",
  "Nothing can be us. Pero tu demo sí puede ser Tölm.",
  "House y tech house desde Guadalajara. Suéltalo aquí.",
];

const COPY = {
  es: {
    eyebrow: "Demos / Tölm Records",
    big: "DEMOS",
    ticker: "Demos abiertos",
    title: "Envío de Demos",
    stepsTitle: "Cómo funciona",
    steps: [
      ["Envío", "Sube hasta 10 tracks."],
      ["Revisión", "Escuchamos cada propuesta."],
      ["Contacto", "Si encaja con nuestra línea, te contactamos."],
    ],
    rules: ["100 MB por archivo", "Máx. 10 archivos", "Título + artista en el nombre"],
    sec: ["Tú", "Tu música", "Archivos", "Tu historia"],
    intro:
      "Envía tu música a Tölm Records. Recibimos house y tech house. Si encaja con nuestra línea, te contactaremos.",
    artist: "Nombre de artista",
    email: "Correo electrónico",
    type: "¿Es Demo o Promo?",
    samples: "¿Tus demos contienen samples?",
    cleared: "¿Los samples están liberados?",
    ai: "¿Contiene voces generadas con IA?",
    exclusive: "¿Los demos son exclusivos para Tölm Records?",
    select: "Selecciona",
    yes: "Sí",
    no: "No",
    instagram: "Instagram",
    upload: "Sube tus demos — deben llevar título del track y nombre de artista",
    drop: "Suelta tus demos aquí",
    dropSub: "Arrastra y suelta tus archivos",
    choose: "Elegir archivo",
    remove: "Quitar",
    about: "Sobre el artista — información adicional",
    submit: "Enviar demo",
    sending: "Subiendo…",
    required: "Falta este dato",
    badEmail: "Escribe un correo válido",
    noFiles: "Sube al menos un archivo",
    badFile: "Solo archivos de audio, máximo 100 MB por archivo",
    tooMany: `Máximo ${MAX_FILES} archivos`,
    error: "Algo salió mal al enviar. Intenta de nuevo.",
    success: "Recibido. Gracias por enviarnos tu música.",
    another: "Enviar otro demo",
    privacyPre: "Al enviar aceptas nuestro",
    privacy: "Aviso de Privacidad",
  },
  en: {
    eyebrow: "Demos / Tölm Records",
    big: "DEMOS",
    ticker: "Demos open",
    title: "Demo Submissions",
    stepsTitle: "How it works",
    steps: [
      ["Submission", "Upload up to 10 tracks."],
      ["Review", "We listen to every submission."],
      ["Contact", "If it fits our line, we will get in touch."],
    ],
    rules: ["100 MB per file", "Max. 10 files", "Track title + artist in the name"],
    sec: ["You", "The music", "Files", "Your story"],
    intro:
      "Send your music to Tölm Records. We accept house and tech house. If it fits our line, we will get in touch.",
    artist: "Artist name",
    email: "Email address",
    type: "Is this a Demo or a Promo?",
    samples: "Do these demos contain samples?",
    cleared: "Are the samples cleared?",
    ai: "Does this contain AI vocals?",
    exclusive: "Are these demos exclusive to Tölm Records?",
    select: "Please select",
    yes: "Yes",
    no: "No",
    instagram: "Instagram",
    upload: "Upload your demos — must include track title & artist name",
    drop: "Drop demos here",
    dropSub: "Drag and drop files here",
    choose: "Choose a file",
    remove: "Remove",
    about: "About the artist — any additional information",
    submit: "Submit demo",
    sending: "Uploading…",
    required: "This field is required",
    badEmail: "Enter a valid email",
    noFiles: "Upload at least one file",
    badFile: "Audio files only, 100 MB max per file",
    tooMany: `${MAX_FILES} files max`,
    error: "Something went wrong. Please try again.",
    success: "Received. Thank you for sending us your music.",
    another: "Send another demo",
    privacyPre: "By submitting you accept our",
    privacy: "Privacy Notice",
  },
};

type Field = "artista" | "email" | "tipo" | "samples" | "cleared" | "ai" | "exclusivo" | "files";

function DemosPage() {
  const { lang } = useI18n();
  const c = COPY[lang];
  const [dIdx, setDIdx] = useState(0);
  const [hideSteps, setHideSteps] = useState(false);
  const [preview, setPreview] = useState(false);
  useEffect(() => setPreview(new URLSearchParams(window.location.search).has("d")), []);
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
  const [hover, setHover] = useState(false);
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
        contentType: f.type || MIME[f.name.split(".").pop()?.toLowerCase() ?? ""] || "application/octet-stream",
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

  const label = "block font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/60";
  const line = (bad?: string) =>
    `w-full border-0 border-b-2 bg-transparent px-0 py-3 text-lg text-foreground outline-none transition placeholder:text-foreground/25 focus:border-accent ${
      bad ? "border-red-500" : "border-foreground/25"
    }`;
  const err = (f: Field) =>
    errors[f] ? (
      <span role="alert" className="mt-1 block font-mono text-[10px] uppercase tracking-[0.12em] text-red-500">
        {errors[f]}
      </span>
    ) : null;

  const segmented = (
    f: Field,
    text: string,
    value: string,
    set: (v: string) => void,
    options: [string, string][],
  ) => (
    <div role="radiogroup" aria-label={text}>
      <span className={label}>{text} *</span>
      <div className="mt-2 flex gap-2">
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
            className={`flex-1 border-2 px-4 py-3 font-mono text-xs font-bold uppercase tracking-[0.2em] transition ${
              value === v
                ? "border-accent bg-accent text-ink"
                : errors[f]
                  ? "border-red-500 text-foreground/70 hover:border-accent"
                  : "border-foreground/25 text-foreground/70 hover:border-accent hover:text-accent"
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
    segmented(f, text, value, (v) => set(v as YesNo), [
      ["si", c.yes],
      ["no", c.no],
    ]);

  const heading = (n: number) => (
    <div className="flex items-baseline gap-4 border-b border-foreground/15 pb-3">
      <span className="font-display text-4xl leading-none text-accent md:text-5xl">0{n + 1}</span>
      <h2 className="font-mono text-xs font-bold uppercase tracking-[0.24em]">{c.sec[n]}</h2>
    </div>
  );

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* HERO — flat green block, giant type */}
      <section className="relative overflow-hidden bg-accent text-ink">
        <div className="mx-auto max-w-[1400px] px-6 pb-6 pt-10 md:pt-14">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.28em]">{c.eyebrow}</p>
          <h1 className="mt-2">
            <span className="sr-only">{c.title}</span>
            <DemosWord tone="ink" />
          </h1>
        </div>
        <div aria-hidden className="overflow-hidden border-y-2 border-ink bg-ink py-2 text-accent">
          <div className="flex w-max animate-[ticker_28s_linear_infinite] motion-reduce:animate-none">
            {[0, 1].map((t) => (
              <div key={t} className="flex shrink-0 items-center">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className="flex shrink-0 items-center gap-6 px-6 font-mono text-[11px] font-bold uppercase tracking-[0.24em]">
                    {c.ticker} <span>★</span> House <span>★</span> Tech House <span>★</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1400px] gap-14 px-6 py-16 md:py-24 lg:grid-cols-12 lg:gap-20">
        {/* LEFT — how it works */}
        <aside className="lg:col-span-5">
          <div className="lg:sticky lg:top-40">
            <p className="max-w-md text-base leading-relaxed text-foreground/80 md:text-lg">{preview ? DESC_OPTS[dIdx] : c.intro}</p>

            {!(preview && hideSteps) && (<><p className="mt-12 font-mono text-[10px] uppercase tracking-[0.24em] text-foreground/50">{c.stepsTitle}</p>
            <ol className="mt-4 divide-y divide-foreground/15 border-y border-foreground/15">
              {c.steps.map(([t, d], i) => (
                <li key={t} className="grid grid-cols-[3.5rem_1fr] items-start gap-4 py-5">
                  <span className="font-display text-5xl leading-[0.8] text-accent">{i + 1}</span>
                  <div>
                    <p className="font-display text-2xl leading-none">{t}</p>
                    <p className="mt-2 text-sm text-foreground/65">{d}</p>
                  </div>
                </li>
              ))}
            </ol>

            <ul className="mt-8 flex flex-wrap gap-2">
              {c.rules.map((r) => (
                <li key={r} className="border border-accent/70 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                  {r}
                </li>
              ))}
            </ul></>)}
            {preview && (
              <div className="mt-8 border border-accent/60 p-3 font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                <p className="mb-2">Vista previa · descripción</p>
                <div className="flex flex-wrap gap-1.5">
                  {DESC_OPTS.map((_, i) => (
                    <button key={i} type="button" onClick={() => setDIdx(i)} className={"px-2.5 py-1 border " + (i === dIdx ? "bg-accent text-ink border-accent" : "border-accent/50")}>{i + 1}</button>
                  ))}
                  <button type="button" onClick={() => setHideSteps((v) => !v)} className="border border-accent/50 px-2.5 py-1">{hideSteps ? "Con pasos" : "Sin pasos"}</button>
                </div>
              </div>
            )}
          </div>
        </aside>

        {/* RIGHT — form */}
        <div className="lg:col-span-7">
          {status === "success" ? (
            <div className="bg-accent px-8 py-14 text-ink md:px-12 md:py-20">
              <p className="font-display text-[clamp(3.5rem,10vw,7rem)] leading-[0.85] tracking-[-0.03em]">
                {lang === "en" ? "RECEIVED" : "RECIBIDO"}
              </p>
              <p className="mt-6 max-w-md font-mono text-sm font-bold uppercase tracking-[0.1em]">{c.success}</p>
              <button
                type="button"
                onClick={reset}
                className="mt-10 border-2 border-ink px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.22em] transition hover:bg-ink hover:text-accent"
              >
                {c.another}
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="space-y-14">
              <div className="space-y-7">
                {heading(0)}
                <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
                  <label className="block">
                    <span className={label}>{c.artist} *</span>
                    <input value={artista} maxLength={120} onChange={(e) => setArtista(e.target.value)} className={line(errors.artista)} />
                    {err("artista")}
                  </label>
                  <label className="block">
                    <span className={label}>{c.email} *</span>
                    <input type="email" autoComplete="email" placeholder="ejemplo@correo.com" value={email} onChange={(e) => setEmail(e.target.value)} className={line(errors.email)} />
                    {err("email")}
                  </label>
                  <label className="block sm:col-span-2">
                    <span className={label}>{c.instagram}</span>
                    <div className="flex items-center">
                      <span className="border-b-2 border-foreground/25 py-3 pr-2 font-display text-lg text-accent">@</span>
                      <input value={instagram} maxLength={60} onChange={(e) => setInstagram(e.target.value)} className={line()} />
                    </div>
                  </label>
                </div>
              </div>

              <div className="space-y-7">
                {heading(1)}
                <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
                  {segmented("tipo", c.type, tipo, setTipo, [["demo", "Demo"], ["promo", "Promo"]])}
                  {yesNo("exclusivo", c.exclusive, exclusivo, setExclusivo)}
                  {yesNo("samples", c.samples, samples, setSamples)}
                  {samples === "si" ? yesNo("cleared", c.cleared, cleared, setCleared) : <div className="hidden sm:block" />}
                  {yesNo("ai", c.ai, ai, setAi)}
                </div>
              </div>

              <div className="space-y-5">
                {heading(2)}
                <span className={label}>{c.upload} *</span>
                <div
                  onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
                  onDragLeave={() => setDrag(false)}
                  onDrop={(e) => { e.preventDefault(); setDrag(false); addFiles(e.dataTransfer.files); }}
                  onClick={() => inputRef.current?.click()}
                  onMouseEnter={() => setHover(true)}
                  onMouseLeave={() => setHover(false)}
                  className={`group relative cursor-pointer overflow-hidden border-2 border-dashed px-6 py-12 text-center transition ${
                    drag ? "border-accent bg-accent text-ink" : errors.files ? "border-red-500" : "border-foreground/30 hover:border-accent"
                  }`}
                >
                  <VinylDisc active={drag || hover} />
                  <p className="mt-6 font-display text-3xl leading-none tracking-tight md:text-4xl">{c.drop}</p>
                  <p className={`mt-2 text-sm ${drag ? "text-ink/70" : "text-foreground/60"}`}>{c.dropSub}</p>
                  <span className="mt-6 inline-block border-2 border-current px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.22em]">
                    {c.choose}
                  </span>
                  <input
                    ref={inputRef}
                    type="file"
                    multiple
                    accept="audio/*,.wav,.mp3,.aif,.aiff,.flac,.m4a,.aac,.ogg,.opus,.wma,.alac"
                    className="hidden"
                    onClick={(e) => e.stopPropagation()}
                    onChange={(e) => { addFiles(e.target.files); e.target.value = ""; }}
                  />
                </div>
                {err("files")}
                {files.length > 0 && (
                  <ul className="space-y-2">
                    {files.map((f, i) => (
                      <li key={`${f.name}-${i}`} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 border-b border-foreground/15 py-2.5">
                        <span className="bg-accent px-2 py-1 font-mono text-[10px] font-bold uppercase text-ink">
                          {f.name.split(".").pop()}
                        </span>
                        <span className="min-w-0 truncate font-mono text-xs">
                          {f.name} <span className="text-foreground/50">· {(f.size / 1024 / 1024).toFixed(1)} MB</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => setFiles((p) => p.filter((_, j) => j !== i))}
                          className="shrink-0 font-mono text-[10px] uppercase tracking-[0.18em] text-accent hover:underline"
                          disabled={status === "loading"}
                        >
                          {c.remove}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="space-y-5">
                {heading(3)}
                <label className="block">
                  <span className={label}>{c.about}</span>
                  <textarea rows={5} maxLength={3000} value={acerca} onChange={(e) => setAcerca(e.target.value)} className={`${line()} resize-y border-2 px-4`} />
                </label>
              </div>

              <div>
                {status === "error" && (
                  <p role="alert" className="mb-4 font-mono text-xs uppercase tracking-[0.1em] text-red-500">{c.error}</p>
                )}
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="flex w-full items-center justify-between gap-3 bg-accent px-8 py-6 font-display text-3xl leading-none tracking-tight text-ink shadow-[8px_8px_0_0_var(--cream)] transition hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-[4px_4px_0_0_var(--cream)] disabled:cursor-not-allowed disabled:opacity-60 md:text-4xl"
                >
                  <span>{status === "loading" ? `${c.sending} ${progress}%` : c.submit}</span>
                  <span aria-hidden>→</span>
                </button>
                <p className="mt-5 text-xs text-foreground/60">
                  {c.privacyPre}{" "}
                  <Link to="/aviso-privacidad" className="text-accent underline underline-offset-2 hover:no-underline">{c.privacy}</Link>.
                </p>
              </div>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}

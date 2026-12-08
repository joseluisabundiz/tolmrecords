import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";

import { supabase } from "@/integrations/supabase/client";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/demos")({
  head: () => ({
    meta: [
      { title: "Envío de Demos — Tölm Records" },
      { name: "description", content: "Envía tu música House y Tech House a Tölm Records. Sube tus demos en WAV o MP3 320." },
      { property: "og:title", content: "Envío de Demos — Tölm Records" },
      { property: "og:description", content: "Envía tus demos de House y Tech House al A&R de Tölm Records." },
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
    eyebrow: "— A&R Tölm Records",
    title: "Envío de Demos",
    intro:
      "Una vez enviado tu track, danos hasta 4 semanas para que nuestro equipo de A&R lo escuche. Si no tienes respuesta en ese tiempo, esta vez no fue seleccionado. Gracias por mandarnos tu música; sigue enviando tracks nuevos.",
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
    upload: "Sube tus demos (solo WAV / MP3 320) — deben llevar título del track y nombre de artista",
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
    badFile: "Solo WAV o MP3, máximo 50 MB por archivo",
    tooMany: `Máximo ${MAX_FILES} archivos`,
    error: "Algo salió mal al enviar. Intenta de nuevo.",
    success: "¡Recibido! Escucharemos tu demo en las próximas semanas.",
    another: "Enviar otro demo",
    privacyPre: "Al enviar aceptas nuestro",
    privacy: "Aviso de Privacidad",
  },
  en: {
    eyebrow: "— Tölm Records A&R",
    title: "Demo Submissions",
    intro:
      "Once you've submitted your track, please allow up to 4 weeks for our A&R team to review it. If you haven't heard back within this time, your submission wasn't successful on this occasion. Thanks for sending us your music; keep sending new tracks.",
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
    upload: "Upload demos (WAV / 320 MP3 only) — must include track title & artist name",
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
    badFile: "WAV or MP3 only, 50 MB max per file",
    tooMany: `${MAX_FILES} files max`,
    error: "Something went wrong. Please try again.",
    success: "Received! We'll listen to your demo in the coming weeks.",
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

  const label = "font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/60";
  const box = (bad?: string) =>
    `mt-1.5 w-full border-2 bg-transparent px-3 py-2.5 text-sm text-foreground outline-none transition focus:border-accent ${
      bad ? "border-red-500" : "border-foreground/30"
    }`;
  const err = (f: Field) =>
    errors[f] ? (
      <span role="alert" className="mt-1 block font-mono text-[10px] uppercase tracking-[0.12em] text-red-500">
        {errors[f]}
      </span>
    ) : null;

  const yesNo = (f: Field, text: string, value: YesNo, set: (v: YesNo) => void) => (
    <label className="block">
      <span className={label}>{text} *</span>
      <select
        value={value}
        onChange={(e) => {
          set(e.target.value as YesNo);
          setErrors((p) => ({ ...p, [f]: undefined }));
        }}
        className={`${box(errors[f])} bg-background`}
      >
        <option value="">{c.select}</option>
        <option value="si">{c.yes}</option>
        <option value="no">{c.no}</option>
      </select>
      {err(f)}
    </label>
  );

  return (
    <main className="grain min-h-screen bg-background text-foreground">
      <section className="mx-auto max-w-3xl px-6 py-20 md:py-28">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent">{c.eyebrow}</p>
        <h1 className="mt-3 font-display text-5xl leading-[0.95] tracking-tight md:text-7xl">{c.title}</h1>
        <p className="mt-8 border-l-2 border-accent pl-6 text-base text-foreground/80 md:text-lg">{c.intro}</p>

        {status === "success" ? (
          <div className="mt-12 border-2 border-accent bg-accent/10 px-6 py-10 text-center sm:px-10">
            <p className="font-display text-3xl text-accent">★</p>
            <p className="mt-2 font-mono text-sm uppercase tracking-[0.12em] text-foreground/90">{c.success}</p>
            <button
              type="button"
              onClick={reset}
              className="mt-6 border-2 border-accent px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.22em] text-accent transition hover:bg-accent hover:text-ink"
            >
              {c.another}
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="mt-12 space-y-5 border-2 border-accent/60 px-6 py-8 sm:px-10">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className={label}>{c.artist} *</span>
                <input value={artista} maxLength={120} onChange={(e) => setArtista(e.target.value)} className={box(errors.artista)} />
                {err("artista")}
              </label>
              <label className="block">
                <span className={label}>{c.email} *</span>
                <input type="email" autoComplete="email" placeholder="ejemplo@correo.com" value={email} onChange={(e) => setEmail(e.target.value)} className={box(errors.email)} />
                {err("email")}
              </label>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className={label}>{c.type} *</span>
                <select
                  value={tipo}
                  onChange={(e) => { setTipo(e.target.value); setErrors((p) => ({ ...p, tipo: undefined })); }}
                  className={`${box(errors.tipo)} bg-background`}
                >
                  <option value="">{c.select}</option>
                  <option value="demo">Demo</option>
                  <option value="promo">Promo</option>
                </select>
                {err("tipo")}
              </label>
              {yesNo("samples", c.samples, samples, setSamples)}
              {samples === "si" && yesNo("cleared", c.cleared, cleared, setCleared)}
              {yesNo("ai", c.ai, ai, setAi)}
              {yesNo("exclusivo", c.exclusive, exclusivo, setExclusivo)}
              <label className="block">
                <span className={label}>{c.instagram}</span>
                <div className="mt-1.5 flex items-stretch">
                  <span className="flex items-center border-2 border-r-0 border-foreground/30 px-3 font-mono text-sm text-accent">@</span>
                  <input value={instagram} maxLength={60} onChange={(e) => setInstagram(e.target.value)} className={`${box()} !mt-0 min-w-0 flex-1`} />
                </div>
              </label>
            </div>

            <div>
              <span className={label}>{c.upload} *</span>
              <div
                onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
                onDragLeave={() => setDrag(false)}
                onDrop={(e) => { e.preventDefault(); setDrag(false); addFiles(e.dataTransfer.files); }}
                className={`mt-1.5 flex flex-col items-center justify-center border-2 border-dashed px-6 py-10 text-center transition ${
                  drag ? "border-accent bg-accent/10" : errors.files ? "border-red-500" : "border-foreground/30"
                }`}
              >
                <p className="font-display text-2xl tracking-tight">{c.drop}</p>
                <p className="mt-1 text-sm text-foreground/60">{c.dropSub}</p>
                <button
                  type="button"
                  onClick={() => inputRef.current?.click()}
                  className="mt-5 border-2 border-accent px-6 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.22em] text-accent transition hover:bg-accent hover:text-ink"
                >
                  {c.choose}
                </button>
                <input
                  ref={inputRef}
                  type="file"
                  multiple
                  accept=".wav,.mp3,audio/wav,audio/mpeg"
                  className="hidden"
                  onChange={(e) => { addFiles(e.target.files); e.target.value = ""; }}
                />
              </div>
              {err("files")}
              {files.length > 0 && (
                <ul className="mt-3 space-y-2">
                  {files.map((f, i) => (
                    <li key={`${f.name}-${i}`} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border border-foreground/20 px-3 py-2">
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

            <label className="block">
              <span className={label}>{c.about}</span>
              <textarea rows={5} maxLength={3000} value={acerca} onChange={(e) => setAcerca(e.target.value)} className={box()} />
            </label>

            {status === "error" && (
              <p role="alert" className="font-mono text-xs uppercase tracking-[0.1em] text-red-500">{c.error}</p>
            )}

            <button
              type="submit"
              disabled={status === "loading"}
              className="flex w-full items-center justify-center gap-3 border-2 border-accent bg-transparent px-8 py-4 font-mono text-xs font-bold uppercase tracking-[0.22em] text-accent transition hover:bg-accent hover:text-ink disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === "loading" ? `${c.sending} ${progress}%` : c.submit} <span>→</span>
            </button>
            <p className="text-xs text-foreground/60">
              {c.privacyPre}{" "}
              <Link to="/aviso-privacidad" className="text-accent underline underline-offset-2 hover:no-underline">{c.privacy}</Link>.
            </p>
          </form>
        )}
      </section>
    </main>
  );
}

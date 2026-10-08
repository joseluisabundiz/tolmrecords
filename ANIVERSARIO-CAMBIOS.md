# Cambios temporales — 1er Aniversario Tölm Records (17 oct)

Este archivo lleva el registro de **todo** lo que se modificó solo para la
temporada del aniversario, con su valor/archivo ORIGINAL al lado, para poder
revertir cada cosa sin adivinar qué había antes. Se actualiza cada vez que se
pide un cambio nuevo relacionado con el aniversario.

## 1. Paleta de colores (`src/styles.css`)

Todo pasa por unas pocas variables CSS en `:root`. Los valores originales
(usados todo el año) están comentados ahí mismo, junto a cada línea nueva:

| Variable | Original (todo el año) | Aniversario (actual) |
|---|---|---|
| `--ink` | `oklch(0.16 0.01 150)` (negro) | `#120427` (morado oscuro, mismo matiz que --violet) |
| `--cream` | `oklch(0.97 0.01 130)` | sin cambio |
| `--flame` (accent) | `oklch(0.88 0.27 138)` (verde ácido) | `#F56429` (naranja del póster) |
| `--violet` (nueva) | no existía | `#9051EE` (morado vívido del póster, solo en la cinta) |
| `--card` | `oklch(0.20 0.012 150)` | `#1F0743` |
| `--secondary` / `--muted` | `oklch(0.24 0.02 150)` | `#280856` |
| `--sidebar-accent` | `oklch(0.22 0.01 60)` | `#280856` |

**Nota:** se probó usar el morado vívido (`#9051EE`) como fondo principal de
todo el sitio, pero se veía plano y rompía el contraste en varias secciones
(texto "Próximamente" casi invisible sobre tarjetas claras, etc.), así que se
volvió al morado oscuro con más profundidad. El vívido se quedó solo en la
cinta superior.

**Para revertir:** pegar los valores de la columna "Original" de vuelta en
`:root` (están comentados justo al lado de cada línea nueva, no hay que
buscarlos en ningún otro lado).

Fuera de esas variables, dos colores estaban escritos a mano (no usaban la
variable) y también se cambiaron:
- `src/components/TolmCursor.tsx` — cursor personalizado: era `#B6FF3D`
  (verde), ahora `#F56429` (naranja).
- `src/components/EventTicker.tsx` (la cinta animada de "PRE-REGISTRO YA
  DISPONIBLE") — antes `bg-accent text-ink`, ahora `bg-violet text-accent`
  (para lucir la combinación morado+naranja del póster ahí específicamente).
  Revertir a `bg-accent text-ink`.

## 2. Logos recoloreados (`src/components/AnimatedLogo.tsx`, `src/routes/index.tsx`)

Los 4 logos que rotan en el header/footer y el ícono junto a "VOL. 006" son
imágenes PNG con el color verde ya "horneado" en el archivo — cambiar la
variable de color no los afectaba. Se resolvió renderizándolos como máscara
CSS (`background-color` + `mask-image`) en vez de `<img>` normal, así seguirán
el color de `--accent`/`--ink` automáticamente para siempre, incluyendo
cuando se revierta la paleta a verde. **No hay que revertir nada aquí** —
este cambio es una mejora permanente, no específica del aniversario.

## 3. Videos e imágenes reemplazados

| Sección | Original | Aniversario (actual) |
|---|---|---|
| Showcase 001 "Opening Party" (Fauno) | imagen `s001.url` (`@/assets/showcase-001.jpg.asset.json`) | video `/media/tolm-fauno.mp4` |
| Video de fondo del Hero (portada) | `heroVideo.url` (`@/assets/hero-video.mp4.asset.json`) | video `/media/hero-bg.mp4` |

**Para revertir el showcase 001:** en `src/routes/showcases.tsx`, quitar las
líneas `video: "/media/tolm-fauno.mp4",` y `ratio: 9 / 16,` de esa entrada
(el campo `img: s001.url,` sigue ahí sin tocar, así que basta con borrar esas
dos líneas para que vuelva a mostrar la imagen original).

**Para revertir el video del hero:** en `src/routes/index.tsx`, restaurar el
import `import heroVideo from "@/assets/hero-video.mp4.asset.json";` y
cambiar `src="/media/hero-bg.mp4"` de vuelta a `src={heroVideo.url}`.

Los archivos nuevos (`/public/media/tolm-fauno.mp4`, `/public/media/hero-bg.mp4`)
se pueden dejar en el repo sin problema aunque ya no se usen — no afectan nada,
pero se pueden borrar si se quiere limpiar.

## 4. Sección de Pre-registro — deshabilitada y luego re-habilitada/actualizada

*(Histórico: este punto primero describía cómo se quitó el pre-registro de
todo el sitio. Esa etapa ya quedó revertida — ver punto 6. Se deja el
historial abajo solo como referencia de qué se había tocado.)*

Lo que se había quitado (ahora restaurado, ver punto 6): el popup global en
`__root.tsx`, la cinta `<EventTicker />` en `Header.tsx`, el botón de la
sección Agenda y el estado `prereg` del show en `index.tsx`, el botón en
`showcases.tsx`, y el contenido completo de `pre-registro.tsx` (se había
respaldado en `/_disabled-routes/pre-registro.tsx`).

## 5. Fotos agregadas a galerías (esto NO es temporal, se queda para siempre)

Sunday Sessions (+20 fotos), Ritual of Souls (+20 fotos), Opening Party
(+16 fotos). Estas no son parte de la temática del aniversario — son
contenido real de eventos pasados, así que no aplica revertirlas.

## 6. Re-habilitación y campaña completa del Aniversario (actual)

Se re-habilitó todo lo del punto 4 y se amplió con material nuevo: flyer,
video de 5 segundos, nueva copia y un showcase destacado. Esto es lo que
se tocó, con sus archivos nuevos:

- **Assets nuevos en `public/media/aniversario/`:**
  - `flyer.jpg` — flyer oficial del aniversario (re-exportado del PNG
    original de 21MB/3240×5760 a un JPG de ~320KB/900×1600 para web).
  - `popup-anniversary.mp4` — video vertical `IMG_3660.MOV` re-codificado a
    H.264/AAC con faststart (el original era HEVC en contenedor .MOV, no
    reproducible de forma confiable en todos los navegadores).
  - `flyer-reel.mp4` — el reel de diseño del flyer (`..._REEL_ORIGEL.mp4`),
    re-codificado/reducido para web; no se usa todavía en ninguna página,
    queda disponible para uso futuro.
- **`src/lib/i18n.tsx`** — copia de la cinta (`ticker.label` / `ticker.text`)
  cambiada a "FIRST ANNIVERSARY anunciado" / "ve los boletos aquí · nothing
  can be us" (antes: "Pre-registro ya disponible"). También `ag.prereg` y
  `ag.preregOpen` (sección Agenda del home) actualizadas a copy de boletos.
- **`src/components/EventTicker.tsx`** — ya no enlaza a `/pre-registro`
  internamente: ahora abre directo el link de Boletomóvil en pestaña nueva
  (`https://boletomovil.com/evento/tolm-records-first-anniversary-2026-10-17`).
- **`src/components/Header.tsx`** — `<EventTicker />` restaurado arriba de
  todo el header.
- **`src/components/AnniversaryVideoPopup.tsx`** (nuevo, reemplaza al viejo
  `PreregistrationPrompt`) — modal centrado que aparece a los 5 segundos de
  navegación (una vez por sesión, vía `sessionStorage`), reproduce
  `popup-anniversary.mp4` en loop y, al hacer click en el video, abre el
  link de Boletomóvil en pestaña nueva. Montado en `src/routes/__root.tsx`.
- **`src/routes/pre-registro.tsx`** — restaurado desde `/_disabled-routes/`
  y reescrito por completo: ya no es un formulario de pre-registro (los
  boletos ya están a la venta), ahora es una página de anuncio con la
  descripción oficial que dio el cliente, line-up (Carbajal destacado como
  headliner, firmado con Paradise Ibiza), fecha/hora/venue, el flyer a
  tamaño completo, y un botón grande a Boletomóvil. El formulario viejo
  (tabla `preregistros_aniversario` en Supabase) ya no se usa desde esta
  página — la tabla sigue existiendo en la base de datos por si se quiere
  consultar el histórico, pero no se escribe más en ella.
- **`src/routes/index.tsx`** — la fila del show en `SHOWS` vuelve a tener
  `status: "prereg"` y `href: "/pre-registro"` (botón "★ Boletos
  disponibles" parpadeante en la Agenda), con el venue actualizado a "...
  — Tito Club".
- **`src/components/AnniversaryBanner.tsx`** (nuevo) — banner ancho con el
  flyer de fondo (difuminado), título, descripción corta y botón, pensado
  para ir arriba de secciones completas (hoy solo en Showcases).
- **`src/routes/showcases.tsx`**:
  - `<AnniversaryBanner />` agregado justo debajo del header de la página,
    antes del listado de showcases.
  - Nuevo showcase `ANIVERSARIO` insertado primero en el arreglo
    `SHOWCASES`, marcado `featured: true`: usa el flyer como imagen, line-up
    completo, badge pulsante "★ Aniversario disponible ★" y un botón propio
    a `/pre-registro` (en vez del botón de galería normal).
  - La tarjeta `featured` tiene un tratamiento visual distinto: borde grueso
    acento, fondo tintado y un glow animado (`@keyframes anivGlow`, nuevo en
    `src/styles.css`) para que resalte del resto de la lista.

**Para revertir todo el punto 6** (volver al estado "deshabilitado" del
punto 4 original): quitar `<EventTicker />` de `Header.tsx`, quitar
`<AnniversaryVideoPopup />` de `__root.tsx` (y borrar el componente),
quitar `<AnniversaryBanner />` y el showcase `featured` de `showcases.tsx`
(y borrar el componente), volver `pre-registro.tsx` a ser el redirect (o
restaurar el formulario viejo desde este historial de git), y en
`index.tsx` volver el show a `status: "soon", href: undefined`.

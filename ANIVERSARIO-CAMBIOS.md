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

## 4. Sección de Pre-registro deshabilitada en todo el sitio

Se quitó el pre-registro de todos lados (ya no es parte de la temática del
aniversario, es un cambio aparte, pero se documenta aquí igual para poder
revertirlo). Esto es lo que se tocó:

- **`src/routes/__root.tsx`** — se quitó el import y el `<PreregistrationPrompt />`
  (el popup que aparecía en todas las páginas). Para revertir: volver a poner
  `import { PreregistrationPrompt } from "../components/PreregistrationPrompt";`
  y `<PreregistrationPrompt />` donde estaba (antes de `<Header />`).
- **`src/components/Header.tsx`** — se quitó el import y el `<EventTicker />`
  (la cinta animada "PRE-REGISTRO YA DISPONIBLE..." arriba del todo). Para
  revertir: volver a poner `import { EventTicker } from "@/components/EventTicker";`
  y `<EventTicker />` justo dentro del `<header>`, antes del contenedor del logo.
- **`src/routes/index.tsx`**:
  - El botón "pre-registro" junto al título de la sección Agenda — se borró
    por completo (usaba la llave `t("ag.prereg")`).
  - La fila del evento "17 OCT — Tölm Records First Anniversary" en el arreglo
    `SHOWS`: tenía `status: "prereg"` y `href: "/pre-registro"` (mostraba un
    botón "REGISTRO" parpadeante); ahora es `status: "soon"` y `href: undefined`
    (muestra "Próximamente" sin link, como cualquier otro show sin fecha).
- **`src/routes/showcases.tsx`** — el botón "Registro ya disponible" / "Registration
  now open" que aparecía en un showcase sin galería — se quitó, ahora no
  muestra nada en su lugar.
- **`src/routes/pre-registro.tsx`** — la página completa (formulario, copy,
  lista de artistas, etc.) se respaldó completa en **`/_disabled-routes/pre-registro.tsx`**
  (fuera de `src/routes/` a propósito, para que el router no la tome en cuenta).
  La ruta activa ahora es solo un redirect a inicio.

**Para revertir todo este punto 4:** mover `/_disabled-routes/pre-registro.tsx`
de vuelta a `src/routes/pre-registro.tsx` (reemplazando el redirect), y
deshacer los 4 cambios de arriba.

## 5. Fotos agregadas a galerías (esto NO es temporal, se queda para siempre)

Sunday Sessions (+20 fotos), Ritual of Souls (+20 fotos), Opening Party
(+16 fotos). Estas no son parte de la temática del aniversario — son
contenido real de eventos pasados, así que no aplica revertirlas.

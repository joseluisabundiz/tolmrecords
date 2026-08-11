# Actualización Tölm Records — hero, roster ampliado y correcciones

Se mantiene el orden de secciones y la estética actual (tipografía, colores, espaciados, tarjetas).

## 1. Hero principal
- El bloque de título pasa a ancho completo del contenedor: `TÖLM RECORDS / HOUSE / TECH HOUSE / DESDE MÉXICO` ocupa las 12 columnas, con tipografía más extendida horizontalmente (tamaño fluido mayor y tracking ajustado), no encajonado en 7 columnas.
- El video deja de estar en la columna derecha y se coloca **debajo del título**, a ancho completo (panorámico 21/9 en desktop, 16/9 en móvil), conservando el borde verde, el pie de coordenadas y el badge giratorio.
- Se conservan el botón de Instagram siempre visible y el ticker.

## 2. Roster — nuevos artistas
Se añaden a la lista central de artistas (misma tarjeta, numeración correlativa y misma página de detalle):

- **04 — ELNEGROGUERRA** · House / Tech House · bio completa (4 párrafos) en ES con traducción EN · Instagram, SoundCloud, contacto `booking@tolmrecords.com` · foto principal + galería con zoom (fotos 1, 2 y 3 adjuntas).
- **05 — VARGAS** · House / Tech House · bio completa ES/EN · SoundCloud, Instagram, YouTube, contacto `booking@tolmrecords.com` · foto principal + galería con zoom (fotos 4, 5 y 6).
- **06 — THE KAZILICS** (dúo: Oscar Yáñez + Andrés Guerra) · House / Tech House · bio completa ES/EN · SoundCloud e Instagram · foto principal + galería con zoom (fotos 7, 8 y 9).

Las galerías usan el mismo componente Lightbox existente (clic para ampliar, flechas, zoom +/−), igual que Tropikos, OSKR y Yañez. Los nuevos artistas aparecen en el roster de la home, en `/roster` y en su página individual `/artistas/{slug}`.

## 3. Contacto
- `demos@tolmrecords.com` → `info@tolmrecords.com` en la sección de contacto/footer y en el aviso de privacidad.
- Los artistas nuevos usan `booking@tolmrecords.com`; los existentes conservan su correo actual salvo indicación contraria.

## 4. Showcases
- Las fotos 4 y 5 de la galería del **Showcase 001** (el cubo verde y la foto de cabina en vivo) se retiran de 001 y pasan a la galería del **Showcase 002 — Tito Club**, que hasta ahora no tenía galería.

## Detalles técnicos
- Las 9 fotos adjuntas se suben al CDN (`lovable-assets`) y se referencian por pointer `.asset.json`.
- Los artistas nuevos se agregan al array `ARTISTS` de `src/lib/artists.ts`, por lo que roster, home y detalle se actualizan automáticamente.
- Textos ES/EN se añaden a las biografías bilingües existentes; ninguna cadena queda sin traducir.
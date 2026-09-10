# Pre-registro del primer aniversario

## Objetivo
Hacer que el pre-registro sea visible desde cualquier página, reforzar el llamado del primer aniversario y ordenar la página del formulario en celular y computadora.

## Cambios
- Mostrar, tras 5 segundos de navegación, un aviso global de “Pre-registro ya disponible” con acceso directo a `/pre-registro`, cierre manual y aparición una sola vez por sesión.
- Actualizar la barra superior animada para anunciar “Pre-registro ya disponible · Primer aniversario · 17 de octubre”.
- Reorganizar `/pre-registro` con una columna de texto más legible y un formulario centrado y estable; en celular todo quedará en una sola columna sin texto amontonado.
- Dar mayor presencia a “nothing can be us. ★” en verde.
- En los showcases futuros sin galería, sustituir “Próximamente” por un enlace animado “Registro ya disponible” hacia `/pre-registro`.
- Mantener los registros privados y consultables únicamente desde el panel del backend; no se añadirá un panel público ni acceso de lectura desde el sitio.
- Revisar el resultado en tamaños de celular y computadora y corregir cualquier desborde o superposición.

## Detalles técnicos
- El aviso global será accesible, podrá cerrarse y respetará `prefers-reduced-motion`.
- La base actual `preregistros_aniversario` y sus permisos de solo inserción pública no cambiarán.
- Se conservará la estética negra y verde del sitio y el sistema bilingüe existente.
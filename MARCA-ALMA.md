# Marca ALMA · línea gráfica oficial

**Regla de Fer (1-dic-2026):** todo lo que se haga de ALMA usa exactamente el branding de su página de venta (`/workshop`). Esto vale para la landing, el área de alumnos, las diapositivas, el VSL, las clases, el video y el motion graphics, los recursos, los flyers y los correos. Nadie se sale de esta línea.

La fuente de verdad es el código. Si este documento y el código no coinciden, manda el código y se corrige este archivo.

| Qué | Dónde vive |
| --- | --- |
| Colores, botones, bloques oscuros y tipografía de títulos | `src/app/globals.css`, bloque «Marca ALMA (blanco y dorado)», clase `.alma` |
| Playfair Display (títulos) | `src/lib/fuentes-alma.ts` → variable `--font-playfair` |
| Poppins (texto) | `src/app/layout.tsx` → variable `--font-poppins` (pesos 300 a 700) |
| Logo | `public/logo-alma.png` |
| Ícono de la app instalable | `public/alma-icon-192.png` y `public/alma-icon-512.png` |
| Área de alumnos | `src/app/globals.css`, bloque «Área del alumno ALMA», solo con los tokens de `.alma` |

La clase `.alma` se aplica en `src/app/(workshop)/layout.tsx` (landing, compra y gracias) y en `src/app/curso/layout.tsx` (área de alumnos). En el código, todo lo de ALMA usa los tokens (`var(--bg)`, `var(--cx-acento)`, `var(--display)`…), nunca colores escritos a mano.

---

## Colores

### Fondo y superficies

| Uso | Color | Token |
| --- | --- | --- |
| Fondo de página (crema) | `#FFFDF8` | `--bg` |
| Tarjetas y superficies | `#FFFFFF` | `--surface` |
| Superficie 2 (cajas suaves, «Terminas con…», recursos) | `#FAF6EC` | `--surface-2` |
| Líneas y bordes | `#EEE5D0` | `--line` |
| Bordes al pasar el cursor | `#E2D4B2` | `--line-hover` |

### Texto

| Uso | Color | Token |
| --- | --- | --- |
| Tinta: texto principal y títulos | `#1B1A17` | `--fg`, `--strong` |
| Texto suave: descripciones y notas | `#6B6457` | `--muted` |

### Oro

| Uso | Color | Token |
| --- | --- | --- |
| Oro principal: acentos, barras de progreso, bordes destacados | `#B8924A` | `--cx-acento`, `--red-btn` |
| Oro hover | `#C9A24B` | `--cx-acento-hover`, `--red` |
| Oro claro: dorado sobre bloques oscuros | `#E8C968` | `--alma-oro-claro` |
| Oro para texto grande sobre crema (títulos, etiquetas de la landing) | `#9C7A28` | `--cx-texto-acento` |
| Oro hondo: texto pequeño, etiquetas y enlaces sobre crema | `#8A6A2C` | `--red-deep` |
| Tinte oro (fondos de etiquetas, lección actual) | `rgba(184,146,74,.12)` | `--cx-acento-tint` |
| Anillo de foco | `0 0 0 4px rgba(184,146,74,.22)` | `--ring` |

> Los tokens `--red`, `--red-btn` y `--red-deep` conservan el nombre del panel de Conexión, pero dentro de `.alma` son oro. ALMA no usa rojo.

**Contraste (medido el 1-dic-2026):** `#9C7A28` sobre crema da 3,95:1, así que solo va en textos grandes. En texto pequeño, etiquetas y enlaces se usa el oro hondo `#8A6A2C` (4,9:1). Sobre bloques oscuros, el dorado va siempre en `#E8C968`.

### Sombras

- **General (tarjetas):** `0 18px 40px -24px rgba(120,92,30,.28)` → `--shadow`.
- **Botón:** `0 12px 26px -14px rgba(156,122,40,.7)`.

---

## Tipografía

- **Títulos:** Playfair Display 600 y 700, con `letter-spacing: -0.01em` → `var(--display)`.
  En la landing, los titulares grandes (`.lp-h1`, `.lp-h2`) van en 700.
- **Texto:** Poppins 300 a 700 (cuerpo en 400; botones y etiquetas en 600).
- **Etiquetas superiores** («Tu curso», «Módulo 1», «Área de alumnos»): Poppins 600, mayúsculas, espaciado ancho, en oro (`#9C7A28` en la landing; `#8A6A2C` cuando son pequeñas, como en el área de alumnos).

---

## Logo

- «ALMA» en serif dorado con degradado y «by Conexión» en gris oscuro: `public/logo-alma.png`.
- Va siempre sobre fondo claro (crema o blanco). Tamaños en el código: 150 px en el login y en la página de gracias (`.embudo-logo`, `.alu-login-logo`), 104 px en la barra de la landing y 74 px en la barra del área de alumnos.
- **Sobre oscuro** se usa la versión con «by Conexión» en blanco. Esa versión todavía no está en `public/`: hasta que se suba, no se pone el logo sobre fondos oscuros.
- No se recolorea, no se estira y no se le ponen sombras ni contornos.

---

## Botones

- **Principal:** degradado de 135° de `#D9B45E` a `#B8924A` (`--alma-boton`), con texto tinta `#1B1A17` y la sombra de botón. Hover: degradado de `#E8C968` a `#C9A24B`.
  Se aplica solo con `.btn`, `.btn-big` o `button[type="submit"]` dentro de `.alma`.
- **Secundario:** fondo blanco (`--surface`), texto tinta y borde `#E2D4B2` (`--line-hover`), sin sombra. Hover en `--surface-2`.
- **Fantasma** (`button.ghost`): transparente con borde `--line`.
- El texto de un botón dorado va siempre en tinta, nunca en blanco.

---

## Bloques oscuros

Para lo que tiene que resaltar: las letras A·L·M·A, el número de módulo con letra, la tarjeta «¿Quieres que lo hagamos por ti?», el reproductor sin video y las lecciones vistas.

- Fondo `#1B1A17` (`--alma-oscuro`, la misma tinta del texto).
- Texto y detalles en oro claro `#E8C968` (`--alma-oro-claro`).
- Borde interior inferior en oro principal: `box-shadow: inset 0 -3px 0 #B8924A`.
- El texto corrido sobre oscuro va en crema (`--bg`) con 78 % de opacidad.

---

## Lo que NO se usa

- **Rojo**, en ningún lado (en la landing, la clase `.rojo` se pinta de oro).
- **Negro puro** (`#000`, `#0D0D0F`): lo oscuro es la tinta `#1B1A17`.
- Uva, lavanda, chicle, menta, petróleo ni ámbar (los colores de versiones viejas del sitio, las diapositivas y el workshop).
- Verde para «completado»: en ALMA, lo hecho se marca con el bloque oscuro y el oro claro.
- Otras tipografías fuera de Playfair Display y Poppins.
- Colores escritos a mano en componentes nuevos: siempre los tokens de `.alma`.

---

## Para piezas fuera del código (diapositivas, video, flyers, correos)

Usa los mismos valores en hexadecimal de este documento: fondo crema `#FFFDF8`, tinta `#1B1A17`, oro `#B8924A` (claro `#E8C968` sobre oscuro), botón con degradado de `#D9B45E` a `#B8924A`, Playfair Display para títulos y Poppins para texto, y el logo de `public/logo-alma.png`.

# Tonos

Presets traducidos a parámetros de Remotion. Cada tono cambia el ritmo, la tipografía y las transiciones.

| Tono | Escenas (15–20 s) | Por escena | Tipografía | Springs / easing | Transiciones |
|---|---|---|---|---|---|
| `default` | 4–5 | 3–5 s | Mixed case, peso 700–800 | `springs.snappy`, `ease.out` | fade 10–12 f, slide |
| `polished` | 3–4 | 4–6 s | Peso 400–600, tracking amplio | `springs.smooth`, entradas de 24–30 f | fade lento 18–24 f |
| `cinematic` | 4–5 | 3–5 s | Muy grande, serif o display condensada | `ease.inOut`, zooms lentos (ImagePan) | fade a negro, cross-zoom |
| `chaotic` | 6–8 | 0.7–2 s | MAYÚSCULAS, 800+, palabras rotadas | `springs.bouncy`, stagger 2 f | cortes duros, slide rápido 6 f |
| `deadpan` | 3–4 | 4–6 s | Una palabra a la vez, mucho vacío | lineal o `ease.out` muy corto | corte seco |
| `app-store` | 4–6 | 2.5–4 s | Limpia, sans, 600–700 | `springs.snappy`, CardStack | slide horizontal, fade |
| `editorial` | 4–5 | 3–4 s | Serif display + sans, alineado a la izquierda | `ease.out`, máscaras (clipPath) | wipe, fade |

## Tonos de los presets (edición Starbots)

Los presets de `studio/presets/` cambian la marca visual; cada uno arranca desde un tono de arriba y le
suma reglas propias:

| Preset | Tono base | Escenas (15–20 s) | Lo que cambia respecto del tono base |
|---|---|---|---|
| `starbots` | `polished` | 3–4 | resplandor violeta de fondo, fade 14–18 f, una idea por pantalla, sin amarillo ni verde |
| `papel-recortado` | `editorial` | 4–5 | poses "en doses" (cada 2 f), boil con semilla, sombra dura corta, entradas con `springs.bouncy` y sonido de contacto |
| `tipografia-cinetica` | `chaotic` | 6–8 | cortes en el beat (`ritmo-y-beat.md`), 1–2 palabras por golpe, la palabra clave cambia de color, respeta 1.2 s / 8 palabras |
| `infografia-datos` | `default` | 4–5 | una cifra por escena, settle-hold ≥ 1 s en la cifra final, cifras tabulares, datos solo del archivo de hechos |
| `lanzamiento-producto` | `app-store` | 4–6 | hook en 2 s, push-in lento sobre la captura real, fade a negro 12–18 f, CTA final ≥ 2 s |

Para la personalidad del movimiento (juguetón, premium, corporativo, enérgico) y sus duraciones, ver
`oficio/direccion.md`.

## Tono libre
Si te dan algo como "tipo keynote de Apple" o "como anuncio de los 90", escribe una línea de interpretación en el storyboard: "pausas largas, fondo negro, texto blanco centrado, una idea por pantalla". Luego elige el preset más cercano como base.

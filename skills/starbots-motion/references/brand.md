# Marca

La marca vive en `studio/brand.json`. Los componentes la leen desde `studio/src/brand/brand.ts`.

```json
{
  "name": "Nombre",
  "tagline": "Claim corto",
  "colors": { "background": "#…", "surface": "#…", "text": "#…", "muted": "#…", "accent": "#…", "accent2": "#…" },
  "fonts": { "display": "Sora", "body": "Geist" },
  "radius": 28,
  "style": "Una línea con el carácter visual",
  "preset": "starbots",
  "logo": "brand/starbots-symbol-purple-512.webp",
  "watermark": { "enabled": true, "src": "brand/starbots-symbol-white-160.png", "opacity": 0.6, "size": 56, "position": "bottom-right", "margin": 40 }
}
```

En la edición Starbots, `brand.json` viene con la marca Starbots (negro tinta `#050307`, violeta
`#7016EF` / `#A252FA`, lavanda `#DBACFA`, Sora + Geist). Cámbiala por la de la persona en cuanto la
tengas; `preset`, `logo` y `watermark` son opcionales.

## Presets de estilo (edición Starbots)

`studio/presets/` trae cinco puntos de partida completos (colores, fuentes con sus pesos, radio, estilo
y reglas de movimiento). Lista y aplica uno desde `studio/`:

```bash
python presets/aplicar.py --lista
python presets/aplicar.py papel-recortado --dry-run   # muestra el cambio sin escribir
python presets/aplicar.py papel-recortado
```

| Preset | Fuentes | Tono base (`tones.md`) | Guía de oficio |
|---|---|---|---|
| `starbots` | Sora + Geist | `polished` | `oficio/direccion.md` |
| `papel-recortado` | Fraunces + Geist | `editorial` | `oficio/papel-recortado.md` |
| `tipografia-cinetica` | Archivo + Geist | `chaotic` | `oficio/ritmo-y-beat.md` |
| `infografia-datos` | Space Grotesk + Geist | `default` | `oficio/efectos-y-graficas.md` |
| `lanzamiento-producto` | Inter Tight + Geist | `app-store` | `oficio/camara-y-cortes.md` |

El script conserva `name`, `tagline`, `logo` y `watermark` (son de la marca, no del estilo) y cambia los
imports de `src/brand/brand.ts` para que la fuente real coincida. Un preset es un punto de partida: si
la persona trae su marca, su paleta manda y el preset solo aporta tipografía y reglas de movimiento.

## De dónde sale
1. **La persona la da**: hex, fuentes, logo. Úsala tal cual.
2. **De una imagen o captura**: léela, extrae 3 a 5 colores dominantes (fondo, texto, acento) e identifica el estilo tipográfico.
3. **De un sitio**: pide la URL y mira su CSS y capturas. Busca variables `--color-*` y `font-family`.
4. **No hay marca**: usa el motor de diseño (`design-engine.md`) para proponer estilo, paleta y par tipográfico según el tono:
   `python3 <skill-dir>/engine/design/scripts/search.py "<producto> <industria> <mood>" --design-system -p "<Nombre>"`

## Cambiar fuentes
1. Mira si existe `studio/node_modules/@remotion/google-fonts/dist/esm/<NombreSinEspacios>.mjs`.
2. Cambia los imports en `src/brand/brand.ts`:
   ```ts
   import { loadFont as loadDisplay } from "@remotion/google-fonts/Syne";
   ```
3. Actualiza `fonts` en `brand.json`. Es solo informativo; la fuente real es la del import.
4. Fuente propia (.woff2/.ttf): ponla en `studio/public/fonts/` y cárgala con `loadFont` de `@remotion/fonts`. Si no está instalado: `npm i @remotion/fonts@<misma versión que remotion>`.

## Contraste
Texto sobre fondo ≥ 4.5:1. Texto grande (más de 48 px) ≥ 3:1. Si el acento no llega sobre el fondo, úsalo en formas y no en texto.

## Logo
Archivo de la persona en `studio/public/brand/logo.svg` (o png), usado con `<Img src={staticFile("brand/logo.svg")} />`. `LogoReveal` trae un símbolo genérico: reemplázalo por el logo real cuando exista. Nunca recrees el logo de una marca de terceros.

Edición Starbots: pon la ruta en `"logo"` de `brand.json` y `LogoReveal` lo usará solo, sin recolorearlo. Si borras `"logo"`, vuelve el símbolo genérico.

## Marca de agua
Todas las composiciones salen con una marca de agua: `Root.tsx` envuelve cada entrada de `compositions/index.ts` con `withWatermark` (`src/components/Watermark.tsx`). Se controla en `brand.json` → `"watermark"`:

| Campo | Qué hace | Por defecto |
|---|---|---|
| `enabled` | `false` la apaga en todos los renders | `true` |
| `src` | imagen dentro de `studio/public/` | `brand/starbots-symbol-white-160.png` |
| `opacity` | 0 a 1 | `0.6` |
| `size` | lado en px sobre un lienzo de 1080 (se escala con el formato) | `56` |
| `position` | `bottom-right`, `bottom-left`, `top-right` o `top-left` | `bottom-right` |
| `margin` | distancia al borde (en 9:16 se suma a las zonas de UI de Reels/TikTok) | `40` |

Para usar el logo de la persona: copia su PNG (idealmente blanco o monocromo, fondo transparente) a `studio/public/brand/` y cambia `src`. Si la persona pide el video sin marca de agua, pon `enabled: false`; no la quites del código.

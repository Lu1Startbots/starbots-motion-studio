# Motor opcional: Motion Canvas para explainers largos

> Parte de **Starbots Motion Studio** (edición Starbots de
> [motion-architect](https://github.com/soyenriquerocha/motion-architect) de Enrique Rocha). El motor
> principal sigue siendo Remotion (`studio/`). Este es un **segundo motor opcional** para piezas largas
> por capítulos (capacitaciones, explainers de 3 a 15 minutos, cursos).

**Estado:** plantilla mínima funcional con tres capítulos de ejemplo neutros. El flujo (render por
capítulos con caché, caché de cuadros, unión con voz y verificación) viene de una producción real de
Starbots, limpiado de todo contenido de proyecto. Esta versión limpia no se ha ejecutado todavía en
integración continua: si algo falla en tu máquina, abre un issue con el log de `output/render-*.log`.

## ¿Cuándo usar Motion Canvas en vez de Remotion?

| Necesitas… | Usa |
|---|---|
| Reels, anuncios, piezas de 5 a 60 s, 4 formatos | **Remotion** (`studio/`) |
| Un explainer de varios minutos, por capítulos, con narración que manda | **Motion Canvas** (aquí) |
| Animar con código "en secuencia" (`yield*`), estilo presentación | **Motion Canvas** |
| Componentes React, Tailwind, Lottie | **Remotion** |

## Requisitos

- Node.js 20 o superior.
- ~600 MB para `node_modules` (Motion Canvas, Vite, Playwright, FFmpeg estático).
- Un Chromium para renderizar sin pantalla: en Windows se usa Edge; en macOS y Linux,
  `npx playwright install chromium` (~150 MB).
- Opcional: narración local con `skills/starbots-motion/engine/voice/` (Python 3.10+).

Costo: **0**. Todo corre en tu computadora.

## Inicio rápido

```bash
cd engines/motion-canvas
npm install
npm run serve            # editor en http://127.0.0.1:9000 (vista previa en vivo)
npm run muestras         # stills de revisión en output/qa/1080/
npm run render           # capítulos en output/capitulos/1080/ + output/explainer_1080p.mp4
npm run verificar        # resolución, fps, frames y audio del MP4 final
```

Render rápido de prueba: `npm run render -- --alto=720`. Un solo capítulo:
`npm run render -- --capitulo=C02`.

## Con narración (la voz manda)

1. Escribe el guion con **un segmento por capítulo** y el mismo id (`C01`, `C02`, …). Ver
   `skills/starbots-motion/engine/voice/ejemplo.json`.
2. Genera la voz en esta carpeta:
   ```bash
   python ../../skills/starbots-motion/engine/voice/narrar.py guion.json --out voice
   ```
3. Lleva las duraciones y las frases a los capítulos: `npm run voz`.
4. En cada escena, sincroniza con `cue(c, 'palabra', respaldo)`: devuelve el segundo en que se dice
   esa palabra dentro del capítulo.
5. `npm run render`: une los capítulos y mezcla `voice/narracion.wav` a −14 LUFS.

Para escuchar la voz en el editor, descomenta las dos líneas de audio de `src/project.ts`.

## Estructura

```
engines/motion-canvas/
├── src/
│   ├── project.ts            # orden de escenas (= orden de capitulos.json)
│   ├── project.meta          # 1920×1080, 30 fps, exportador FFmpeg
│   ├── theme.ts              # colores, fuente y marca de agua
│   ├── styles.css            # Sora local con @fontsource
│   ├── film/
│   │   ├── capitulos.json    # id, título, escena, duración y cues de cada capítulo
│   │   ├── capitulos.ts      # capitulo(), cue(), indice()
│   │   └── ui.ts             # marco(), texto(), tarjeta(), aparecer(), en(), terminar()…
│   ├── scenes/               # intro.tsx, capitulo.tsx, cierre.tsx (ejemplos neutros)
│   └── assets/               # símbolo de Starbots (marca de agua y cierre)
├── scripts/
│   ├── render.mjs            # render por capítulos con caché + unión + voz
│   ├── frame-cache.mjs       # reutiliza el PNG de frames idénticos
│   ├── voz-a-capitulos.mjs   # timeline.json de la voz → capitulos.json
│   └── verificar.mjs         # ffprobe + volumedetect del MP4 final
└── voice/                    # salida de narrar.py (git la ignora, salvo su README)
```

## Reglas de la plantilla

- **Cada capítulo dura exactamente su `duracion`.** Termina cada escena con `yield* terminar(f.cuerpo, c)`.
- **Diseña en 1920 × 1080 lógicos.** `marco()` escala la raíz al tamaño real; el mismo código sirve
  para 720p, 1080p o 4K.
- **La caché es por capítulo:** si cambias `scenes/capitulo.tsx`, solo se vuelve a renderizar ese
  capítulo. Si cambias `ui.ts`, `theme.ts` o `capitulos.ts`, se renderizan todos.
- **Marca de agua:** `theme.marcaDeAgua` (activa, opacidad, lado). Se dibuja fuera de la "cámara", así
  los acercamientos no la mueven. Para tu logo, reemplaza `src/assets/starbots-symbol-white-160.png`.
- **Determinismo:** nada de `Math.random()` ni relojes; todo depende del tiempo de la escena (ver
  `skills/starbots-motion/references/oficio/tecnicas-de-render.md`).

## Agregar un capítulo

1. Copia `src/scenes/capitulo.tsx` a `src/scenes/mi-capitulo.tsx` y cambia `capitulo('C02')` por el id nuevo.
2. Agrégalo a `src/project.ts` en el orden correcto.
3. Agrégalo a `src/film/capitulos.json` con `"escena": "mi-capitulo"`.

## Licencias

- Motion Canvas (`@motion-canvas/*`): MIT © 2022 motion-canvas.
- `@motion-canvas/ffmpeg` y `@ffmpeg-installer/ffmpeg`: MIT; el binario de FFmpeg que descarga tiene su
  propia licencia (LGPL/GPL según la compilación).
- Sora (`@fontsource/sora`): SIL Open Font License 1.1.
- Plantilla, escenas y scripts: MIT © 2026 Starbots (Luis Rendón).

Textos completos en `../../third_party/licenses/` y detalle en `../../THIRD_PARTY_NOTICES.md`.

# Avisos de terceros — Starbots Motion Studio

Starbots Motion Studio es la edición Starbots de **[motion-architect](https://github.com/soyenriquerocha/motion-architect)**, de Enrique Rocha (@soyenriquerocha), con licencia MIT. Todo lo que trae el original se conserva con sus avisos. Lo nuevo de esta edición se lista abajo con su fuente, licencia, versión fijada (pin) y ubicación en el repo.

La licencia completa de cada fuente está en [`third_party/licenses/`](third_party/licenses/). Los componentes que ya incluía el original (motor de visión, motor de diseño, criterio de Emil Kowalski, estructura de storyboard, SFX CC0) siguen listados, con sus textos de licencia, en [`third_party/NOTICES.md`](third_party/NOTICES.md).

## 1. Obra base

| Repo | Autor | Licencia | Pin | Qué se tomó | Dónde quedó |
|---|---|---|---|---|---|
| [soyenriquerocha/motion-architect](https://github.com/soyenriquerocha/motion-architect) | Enrique Rocha (@soyenriquerocha) · tododeia.com | MIT | `7ccfd680cba21fccb9d301f12cef32636508d94d` | Todo el proyecto: estudio de Remotion, skill, subagente, comandos, motores de visión y diseño, instalador | Todo el repo. La skill se renombró de `skills/motion-architect/` a `skills/starbots-motion/`. Licencia: [`soyenriquerocha-motion-architect.txt`](third_party/licenses/soyenriquerocha-motion-architect.txt) |

Los avisos de autoría del original (bloques `marca-agua` del README y del NOTICE, encabezados `Copyright` con id `er-22575577`) se mantienen sin cambios.

## 2. Guías de oficio y presets (texto reescrito en español)

Ninguno de estos archivos copia texto literal: son síntesis propias en español, adaptadas a Remotion, de los conceptos de cada autor. Cada guía abre con un bloque **Procedencia** que nombra la fuente.

| Repo | Autor | Licencia | Pin | Qué se tomó | Dónde quedó |
|---|---|---|---|---|---|
| [LottieFiles/motion-design-skill](https://github.com/LottieFiles/motion-design-skill) | LottieFiles (© 2025) | MIT | `f9a8a041b85185ee4881b3471d3415e939aac772` | Tres pilares, tres capas, arquetipos de personalidad, reglas de 1/3, estructura en cuatro actos | `skills/starbots-motion/references/oficio/direccion.md` |
| [Lob0Garou/opus-visual-motion-engine](https://github.com/Lob0Garou/opus-visual-motion-engine) | Yuri Queiroz Lobo (© 2026) | MIT | `6e7332191f4dae5e70922844d02d63b0696587ac` | Cámara como transformación del contenedor, cortes como *handoff*, tesis/dispositivo/registros, settle-hold, trampas de determinismo | `skills/starbots-motion/references/oficio/camara-y-cortes.md` |
| [charlie947/motion-graphics-skills](https://github.com/charlie947/motion-graphics-skills) | Charlie Hills (© 2026) | MIT | `229022e` | Catálogo de 16 efectos en reloj de 8 s, guía de gráfica animada | `skills/starbots-motion/references/oficio/efectos-y-graficas.md`, `studio/presets/infografia-datos.json` |
| [dylantarre/animation-principles](https://github.com/dylantarre/animation-principles) | Dylan Tarre (© 2024) | MIT | `8359713` | Principios de Disney aplicados a visualización de datos | `skills/starbots-motion/references/oficio/efectos-y-graficas.md`, `studio/presets/infografia-datos.json` |
| [iart-ai/motion-design-skills](https://github.com/iart-ai/motion-design-skills) | iart.ai (© 2026) | MIT | `3c129f7` | *beat-sync-editing*: frames por beat, rejilla de subdivisiones, tipos de corte, curva de tensión | `skills/starbots-motion/references/oficio/ritmo-y-beat.md` |
| [VisualxIntelligence/motion-tools-and-skills](https://github.com/VisualxIntelligence/motion-tools-and-skills) | Ahmed Albadri (© 2026) | MIT | `2fae287134109449676d9afbfd38318985d75121` | `docs/techniques.md` (técnicas de render y revisión). También es el agregador por el que conocimos las tres fuentes anteriores | `skills/starbots-motion/references/oficio/tecnicas-de-render.md` |
| [emilkowalski/skills](https://github.com/emilkowalski/skills) | Emil Kowalski (© 2026) | MIT | `c8a79627b59d72d764d6ab6f2c87c09a48169833` | *animation-performance*: propiedades baratas y caras, llevado a render de video (el original ya incluía su criterio de animación) | `skills/starbots-motion/references/oficio/rendimiento.md` |
| [0xS4N4TG/papercut-explainer](https://github.com/0xS4N4TG/papercut-explainer) | sanat (© 2026) | MIT | `ff8223abc8136cc09e8d7e9b62ecb5d080c389e1` | Solo reglas de estética y oficio del papel recortado. **No** se incluye su kit, fondos, texturas, música ni código | `skills/starbots-motion/references/oficio/papel-recortado.md`, `studio/presets/papel-recortado.json` |
| [wheresryan22/anatomy](https://github.com/wheresryan22/anatomy) | Ryan (© 2026) | MIT | `1482e8469b0a9e0d8cc18ea2740a01423d29ae80` | Criterio de dibujo isométrico (objeto real, cuatro tonos, orden del pintor). **No** se incluye su kit ni sus ejemplos | `skills/starbots-motion/references/oficio/isometrico-tecnico.md` |

Las licencias están en `third_party/licenses/<owner>-<repo>.txt` (un archivo por fila).

## 3. Solo enlace (nada copiado)

| Repo | Licencia | Pin | Uso |
|---|---|---|---|
| [yihui-dev/awesome-opus5-5-videos](https://github.com/yihui-dev/awesome-opus5-5-videos) | MIT (la lista) | `92aee2f586ac0715cb3cbcb6384834f98a33383d` | Galería de inspiración enlazada desde `skills/starbots-motion/references/oficio/inspiracion.md`. No se copian prompts, videos ni previews: cada uno pertenece a su creador |

## 4. Narración local (se descarga o instala en tu máquina; no viene en el repo)

| Componente | Autor | Licencia | Versión | Cómo entra | Dónde se usa |
|---|---|---|---|---|---|
| [kokoro-onnx](https://github.com/thewh1teagle/kokoro-onnx) | thewh1teagle (© 2025) | MIT | `0.6.1` (pip) | `pip install -r requirements.txt` | `skills/starbots-motion/engine/voice/narrar.py`. Licencia: [`thewh1teagle-kokoro-onnx.txt`](third_party/licenses/thewh1teagle-kokoro-onnx.txt) |
| Modelo [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) (pesos y voces en ONNX) | hexgrad | Apache-2.0 | `kokoro-v1.0.onnx` + `voices-v1.0.bin` de la publicación [`model-files-v1.1`](https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.1), verificados por SHA-256 | `modelos.py` los descarga a la caché del usuario | Licencia: [`hexgrad-kokoro.txt`](third_party/licenses/hexgrad-kokoro.txt). No se modifican los pesos |
| onnxruntime, numpy, soundfile | Microsoft; NumPy; Bastian Bechtold | MIT; BSD-3-Clause; BSD-3-Clause | `1.31.1`, `2.5.4`, `0.14.0` | pip | Dependencias de `narrar.py` |
| phonemizer y espeakng-loader (que empaqueta eSpeak NG) | Bootphon (phonemizer); proyecto eSpeak NG | GPL-3.0+ (phonemizer y eSpeak NG) | las que pida kokoro-onnx | pip, como dependencias de kokoro-onnx | Fonemas para Kokoro. **No se incluyen en este repo** ni se modifican; se instalan aparte en tu máquina. Si empaquetas y redistribuyes un instalador que los incluya, revisa la GPL-3.0 |

## 5. Motor opcional Motion Canvas (dependencias npm; no vienen en el repo)

| Componente | Autor | Licencia | Versión | Dónde se usa |
|---|---|---|---|---|
| [@motion-canvas/core, 2d, ui, vite-plugin](https://github.com/motion-canvas/motion-canvas) | motion-canvas (© 2022) | MIT | `3.17.2` | `engines/motion-canvas/`. Licencia: [`motion-canvas-motion-canvas.txt`](third_party/licenses/motion-canvas-motion-canvas.txt) |
| [@motion-canvas/ffmpeg](https://github.com/motion-canvas/motion-canvas) | motion-canvas (© 2022) | MIT | `1.1.0` | Exportador de video. Licencia: [`motion-canvas-ffmpeg.txt`](third_party/licenses/motion-canvas-ffmpeg.txt) |
| vite, typescript, playwright, ffprobe-static, @ffmpeg-installer/ffmpeg | sus autores | ver cada paquete en npm | ver `engines/motion-canvas/package.json` | Herramientas de desarrollo y render |
| [@fontsource/sora](https://fontsource.org/fonts/sora) | Sora: Jonathan Barnbrook, Julián Moncada | SIL OFL 1.1 | `5.3.1` | Tipografía de la plantilla |

La plantilla (escenas, `scripts/render.mjs`, `scripts/frame-cache.mjs`, `scripts/voz-a-capitulos.mjs`, `scripts/verificar.mjs`) es código propio de Starbots, escrito para este repo a partir del flujo de una producción interna de Starbots. Usa la API pública de Motion Canvas y no copia código de su repositorio.

## 6. Tipografías de los presets

Las fuentes de `studio/presets/*.json` (Sora, Geist, Fraunces, Archivo, Space Grotesk, Inter Tight) se cargan en tiempo de render con `@remotion/google-fonts`, que viene con Remotion. Todas tienen licencia SIL Open Font License 1.1 en Google Fonts. No se incluyen archivos de fuente en el repo.

El panel animado `assets/presets-en.svg` (y su versión `-static`) lleva el texto convertido a contornos de Inter (Rasmus Andersson) y JetBrains Mono (JetBrains), las dos SIL OFL 1.1; no incluye archivos de fuente. Los `assets/hero-*-en.svg` son la versión en inglés de los hero de esta edición. `studio/src/compositions/DemoEn.tsx` y `docs/demo-en.gif` son de esta edición (Copyright (c) 2026 Starbots, MIT) y reusan la estructura de la demo original `Demo.tsx` de Enrique Rocha.

## 7. Marca Starbots

Los logos de `assets/brand/`, `studio/public/brand/` y `engines/motion-canvas/src/assets/` son de **Starbots**. Se incluyen para la marca de agua por defecto y para dar crédito. El código del repo es MIT, pero el logo identifica a Starbots: no lo uses como si fuera tu marca. Para usar tu propio logo en la marca de agua, cambia `studio/brand.json` → `watermark.src` (ver el README, sección «Marca de agua»).

## 8. Motor de video

[Remotion](https://www.remotion.dev) (`studio/`) tiene su propia licencia: es gratis para personas, organizaciones sin fines de lucro y empresas de hasta 3 personas. Las empresas más grandes necesitan una [licencia de empresa](https://www.remotion.dev/license). Revisa sus términos antes de un uso comercial.

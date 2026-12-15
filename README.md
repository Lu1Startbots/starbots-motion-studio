<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark) and (prefers-reduced-motion: reduce)" srcset="assets/hero-dark-static.svg">
    <source media="(prefers-color-scheme: light) and (prefers-reduced-motion: reduce)" srcset="assets/hero-light-static.svg">
    <source media="(prefers-color-scheme: dark)" srcset="assets/hero-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="assets/hero-light.svg">
    <img alt="Starbots Motion Studio: motion graphics con Claude, en tu compu" src="assets/hero-dark.svg" width="100%">
  </picture>
</p>

<p align="center">
  <a href="#inicio-rápido"><img src="https://img.shields.io/badge/Claude_Code-Agente-7016EF?style=for-the-badge&logo=claude&logoColor=white&labelColor=050307" alt="Agente para Claude Code"></a>
  <a href="https://www.remotion.dev"><img src="https://img.shields.io/badge/Remotion-4.0-A252FA?style=for-the-badge&labelColor=050307" alt="Remotion 4.0"></a>
  <a href="engines/motion-canvas/"><img src="https://img.shields.io/badge/Motion_Canvas-3.17-7016EF?style=for-the-badge&labelColor=050307" alt="Motion Canvas 3.17"></a>
  <a href="#requisitos-y-costos"><img src="https://img.shields.io/badge/Windows_·_macOS_·_Linux-A252FA?style=for-the-badge&labelColor=050307" alt="Windows, macOS y Linux"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/Licencia-MIT-7016EF?style=for-the-badge&labelColor=050307" alt="Licencia MIT"></a>
  <a href="README.en.md"><img src="https://img.shields.io/badge/Español_·_English-A252FA?style=for-the-badge&labelColor=050307" alt="Español e inglés"></a>
</p>

<h3 align="center">Le muestras un video que te gusta y tu logo. Claude te entrega el motion graphic renderizado.</h3>

**Starbots Motion Studio** es un agente para Claude Code que hace motion graphics como lo haría un motion designer: mira tus referencias, arma tu marca, escribe un storyboard que tú apruebas, anima con criterio profesional y renderiza el mp4 en vertical, horizontal, cuadrado y 4:5. Esta edición le suma presets de estilo, guías de oficio, narración en español gratis y local, marca de agua y un segundo motor para explainers largos. Todo corre en tu computadora.

> Basado en [motion-architect](https://github.com/soyenriquerocha/motion-architect) de Enrique Rocha (@soyenriquerocha), licencia MIT. Esta edición la mejora y mantiene [Starbots](https://starbots.dev).

<p align="center">
  <a href="#qué-hay-de-nuevo-en-la-edición-starbots">Qué hay de nuevo</a> ·
  <a href="#así-se-ve">Así se ve</a> ·
  <a href="#inicio-rápido">Inicio rápido</a> ·
  <a href="#qué-hace">Qué hace</a> ·
  <a href="#skills-y-comandos">Comandos</a> ·
  <a href="#requisitos-y-costos">Requisitos y costos</a> ·
  <a href="#marca-de-agua">Marca de agua</a> ·
  <a href="#preguntas-frecuentes">FAQ</a> ·
  <a href="#créditos-y-licencias">Créditos</a> ·
  <a href="README.en.md">English</a>
</p>

---

## Qué hay de nuevo en la edición Starbots

| | motion-architect (original) | Starbots Motion Studio |
|---|---|---|
| **Motor de video** | Remotion | Remotion, más un motor opcional de **Motion Canvas** para explainers de varios minutos por capítulos |
| **Criterio de animación** | Principios de movimiento y criterio de Emil Kowalski | Lo mismo, más **9 guías de oficio** en español: dirección, cámara y cortes, ritmo y beat, efectos y gráficas, técnicas de render, rendimiento, papel recortado, isométrico técnico e inspiración |
| **Estilos** | Tu marca, o una propuesta del motor de diseño | Lo mismo, más **5 presets** listos (`starbots`, `lanzamiento-producto`, `tipografia-cinetica`, `infografia-datos`, `papel-recortado`) que se aplican con un comando |
| **Voz en off** | La traes tú | **Narración local y gratis** con Kokoro-82M en español: WAV, tiempos por frase y subtítulos SRT; el video se ajusta a la voz |
| **Marca de agua** | No tiene | **Sí**, configurable en `brand.json`, activada por defecto y fácil de apagar o cambiar por tu logo |
| **Instalación** | macOS y Linux (`install.sh`) | Lo mismo, más **Windows** (`install.ps1`) y la opción `--voz` / `-Voz` |
| **Comandos** | `/motion`, `/motion-render` | Lo mismo, más `/motion-voz` y `/motion-estilo`; `/motion` acepta `--preset` y `--voz` |
| **Documentación** | README en español y resumen en inglés | README completo en español e inglés, FAQ, créditos con versión fijada de cada fuente y [CHANGELOG](CHANGELOG.md) |
| **Lo que no cambia** | | El flujo, los componentes, el motor de visión, el motor de diseño, los SFX y los avisos de autoría del original |

**Estado de la versión 1.0.0-starbots.** Lo nuevo se revisó a mano: los JSON, las rutas, los tipos y los scripts de Python en modo de prueba (`--lista`, `--dry-run`, `--solo-texto`). La narración y el motor de Motion Canvas vienen de una producción real de Starbots, pero esta versión limpia todavía no se ha renderizado de punta a punta. Si algo falla en tu máquina, abre un issue con el log.

## Así se ve

<p align="center">
  <img src="assets/presets.svg" alt="Cinco tarjetas con la paleta, las fuentes y el id de cada preset: Starbots, Lanzamiento de producto, Tipografía cinética, Infografía de datos y Papel recortado" width="100%">
</p>

<p align="center">
  <img src="docs/demo.gif" alt="Demo renderizado con el estudio de Remotion incluido" width="80%"><br>
  <sub>Demo del estudio original de motion-architect (<code>npx remotion render src/index.ts Demo-landscape</code>). En esta edición, el estudio viene configurado con la marca de Starbots y con la marca de agua en la esquina inferior derecha.</sub>
</p>

## Inicio rápido

### Windows

Todo se corre en **PowerShell**: tecla Windows, escribe `PowerShell` y Enter.

**1. Instala lo necesario (una sola vez).** Un comando por línea; si ya tienes alguno, se salta solo.

```powershell
winget install --id Git.Git -e
```
```powershell
winget install --id OpenJS.NodeJS.LTS -e
```
```powershell
winget install --id Gyan.FFmpeg -e
```
```powershell
winget install --id yt-dlp.yt-dlp -e
```
```powershell
winget install --id Python.Python.3.12 -e
```

Instala también [Claude Code](https://claude.com/claude-code). Después **cierra y vuelve a abrir PowerShell** para que reconozca los programas nuevos.

**2. Descarga el estudio** (en PowerShell, en la carpeta donde lo quieras guardar):

```powershell
git clone https://github.com/Lu1Startbots/starbots-motion-studio.git
```
```powershell
cd starbots-motion-studio
```

**3. Instálalo** (en PowerShell, dentro de la carpeta `starbots-motion-studio`):

```powershell
.\install.ps1
```

Si Windows dice que no puede ejecutar scripts, usa este en su lugar:

```powershell
powershell -ExecutionPolicy Bypass -File .\install.ps1
```

**4. Opcional: narración en español gratis.** Descarga una vez ~354 MB de modelos a tu carpeta de usuario:

```powershell
.\install.ps1 -Voz
```

**5. Pídele tu primer video.** Reinicia Claude Code, ábrelo en la carpeta del estudio con `claude` y escribe:

```
/motion un reel vertical de 15 s anunciando mi app, estilo lanzamiento-producto
```

### macOS y Linux

Todo se corre en la **Terminal** (en macOS: Cmd + Espacio, escribe `Terminal` y Enter).

**1. Descarga el estudio:**

```bash
git clone https://github.com/Lu1Startbots/starbots-motion-studio.git
```
```bash
cd starbots-motion-studio
```

**2. Instálalo.** Revisa Node, ffmpeg, yt-dlp y Python; en macOS ofrece instalar con Homebrew lo que falte. Con `--yes` no pregunta nada.

```bash
./install.sh
```

**3. Opcional: narración en español gratis:**

```bash
./install.sh --voz
```

**4. Pídele tu primer video.** Reinicia Claude Code, ábrelo en la carpeta con `claude` y escribe `/motion …` como en Windows.

### Vista previa en vivo

En la terminal, dentro de la carpeta del estudio:

```bash
cd studio
```
```bash
npm run studio
```

Abre http://localhost:3000. Ahí ves cada composición en cada formato, puedes mover el timeline y los cambios que hace Claude aparecen al instante.

## Qué hace

```mermaid
flowchart LR
  A[Tu idea + referencias] --> B{/motion}
  B --> C[Análisis<br/>de referencias]
  B --> D[Marca o preset]
  C --> E[Storyboard]
  D --> E
  E -->|apruebas| V[Voz local<br/>opcional]
  E -->|apruebas| F[Animación]
  V --> F
  F --> G[Revisión<br/>de calidad]
  G --> H[Preview en vivo]
  H --> I[mp4 en 9:16 · 16:9 · 1:1 · 4:5<br/>con marca de agua]
```

### Ve tus referencias
Le pasas un video (link o archivo) o una imagen y entiende el ritmo, los cortes, la paleta y el tipo de movimiento. Con varios videos, despacha un subagente por video en paralelo. Usa los subtítulos cuando existen y, para los que no tienen, puede transcribir si le das una llave (ver [Costos](#requisitos-y-costos)).

### Diseña con tu marca o con un preset
Colores, tipografías y estilo en `studio/brand.json`: los tuyos o los que propone el motor de diseño. Si no tienes marca, aplica un preset:

| Preset | Para | Fuentes |
|---|---|---|
| `starbots` | Piezas tech con look oscuro, premium y brillo violeta | Sora + Geist |
| `lanzamiento-producto` | Anunciar una app, una función nueva o un SaaS; trailers de 15 a 30 s | Inter Tight + Geist |
| `tipografia-cinetica` | Frases de impacto, citas, reels con música o voz en off | Archivo + Geist |
| `infografia-datos` | Reportes, resultados, métricas y explicaciones con números | Space Grotesk + Geist |
| `papel-recortado` | Explicar un proceso o una historia con calidez artesanal | Fraunces + Geist |

```bash
cd studio
python presets/aplicar.py --lista
python presets/aplicar.py infografia-datos --dry-run   # muestra qué cambia sin escribir
python presets/aplicar.py infografia-datos
```

El script cambia colores, fuentes y estilo, y conserva tu nombre, tu logo y tu marca de agua.

### Escribe el storyboard con oficio
Hook, desarrollo y remate, con tiempos exactos a 30 fps. Tú lo apruebas antes de que se anime nada. Para decidir, el agente consulta guías de oficio en `skills/starbots-motion/references/oficio/`, una por momento: dirección y coreografía, cámara y cortes, ritmo y beat, efectos y gráficas, render, rendimiento, papel recortado e isométrico técnico. Lee solo la que necesita.

### Anima con criterio
Easing, timing y springs pensados para que se sienta profesional y no "hecho con IA". Las entradas usan ease-out y nunca escalan desde 0, las salidas son más rápidas, y el texto se queda el tiempo suficiente para leerse. Antes de mostrarte nada, saca stills de los momentos clave y los revisa.

### Narra en español, gratis y en tu compu
Kokoro-82M lee tu guion con voces en español (`ef_dora`, `em_alex`, `em_santa`). Genera:
- `narracion.wav` a 24 kHz,
- `timeline.json` con el inicio y el fin de cada frase en segundos y en frames,
- `narracion.srt` para subtítulos.

```bash
python skills/starbots-motion/engine/voice/narrar.py mi-guion.json --solo-texto   # revisa el corte
python skills/starbots-motion/engine/voice/narrar.py mi-guion.json                # genera el audio
```

La voz manda: nunca se corta ni se acelera una frase (solo se quitan los silencios de los bordes); el video se ajusta a ella con `segmentFrames` y `cueFrame` de `studio/src/lib/voice.ts`. Las frases quedan en caché, así que cambiar una no vuelve a generar las demás. Ejemplo de guion: [`engine/voice/ejemplo.json`](skills/starbots-motion/engine/voice/ejemplo.json).

### Firma tus videos
Cada render sale con una marca de agua pequeña en la esquina, dentro de la zona segura. Se apaga o se cambia en un campo. Detalles en [Marca de agua](#marca-de-agua).

### Explainers largos con Motion Canvas
Para capacitaciones, cursos o explainers de 3 a 15 minutos, `engines/motion-canvas/` trae una plantilla por capítulos: cada capítulo se renderiza por separado y queda en caché, se une con la voz a −14 LUFS y se verifica con ffprobe. Para reels y piezas cortas sigue usando Remotion. Guía completa en [`engines/motion-canvas/README.md`](engines/motion-canvas/README.md).

### Renderiza en cuatro formatos

| Formato | Tamaño | Para |
|---|---|---|
| **Vertical** 9:16 | 1080×1920 | Reels, TikTok, Shorts, Stories |
| **Horizontal** 16:9 | 1920×1080 | YouTube, web, presentaciones |
| **Cuadrado** 1:1 | 1080×1080 | Feed, LinkedIn |
| **Feed** 4:5 | 1080×1350 | Feed de Instagram |

Todo se diseña con unidades relativas al lado corto, así que una misma animación se adapta a los cuatro. Las zonas seguras de Reels y TikTok ya vienen respetadas.

### Pone sonido
Librería de efectos incluida (clicks, impactos, whooshes y teclas, todos CC0), sincronizados con la animación. La música la pones tú o debe tener una licencia clara.

## Skills y comandos

| Nombre | Qué hace | Ejemplo de pedido |
|---|---|---|
| `/motion` | Flujo completo: intake, referencias, marca, storyboard, animación, revisión, preview y render | `/motion anima mi logo (está en ~/Desktop/logo.svg), 5 s, 16:9 y 9:16` |
| `/motion-render` | Renderiza una composición existente en uno o todos los formatos, con poster | `/motion-render MiVideo all` |
| `/motion-voz` | Genera la voz en off local con WAV, tiempos y SRT | `/motion-voz "Pasamos de 0 a 10,000 usuarios en 30 días." --voz em_alex` |
| `/motion-estilo` | Lista o aplica un preset de estilo | `/motion-estilo papel-recortado` |
| Skill `starbots-motion` | Se activa sola cuando pides una animación, aunque no uses `/motion` | "Mira este reel y hazme algo con ese ritmo pero con mi marca, vertical, 12 s" |
| Subagente `reference-analyst` | Analiza un video o imagen de referencia y devuelve un *motion spec* | Lo despacha la skill, uno por video |

Más ejemplos:

```
/motion intro para mi canal de YouTube, estilo editorial, colores de esta imagen: ./captura.png
```
```
/motion un dato animado: "pasamos de 0 a 10,000 usuarios en 30 días", 4:5, --preset infografia-datos
```
```
/motion explainer de 3 minutos sobre cómo funciona nuestra API, con voz, en Motion Canvas
```

## Requisitos y costos

### Requisitos

| Qué | Para | Notas |
|---|---|---|
| [Claude Code](https://claude.com/claude-code) | El agente | |
| Node.js 18+ | Estudio de Remotion | Motion Canvas pide Node 20+ |
| ffmpeg y yt-dlp | Analizar videos, posters, unir audio | El instalador los revisa |
| Python 3 | Motores de visión y diseño, presets | La narración pide Python 3.10+ |
| Git | Descargar y actualizar el estudio | |
| Espacio en disco | Modelos de voz y motor opcional | ~354 MB para Kokoro (solo con `--voz`) y ~600 MB de `node_modules` para Motion Canvas (solo si lo usas) |

Sistemas: Windows, macOS y Linux. Remotion renderiza con el navegador sin pantalla que instala por su cuenta; la plantilla de Motion Canvas usa Edge en Windows y Chromium de Playwright en macOS y Linux. La voz corre en CPU, sin GPU.

### Costos

| Pieza | Costo |
|---|---|
| Este estudio: agente, presets, guías, marca de agua, plantillas | **Gratis** (MIT) |
| Narración con Kokoro-82M | **Gratis**, corre en tu compu (modelo Apache-2.0) |
| Motion Canvas | **Gratis** (MIT) |
| Remotion | Gratis para personas, organizaciones sin fines de lucro y empresas de hasta 3 personas. Las empresas más grandes necesitan una [licencia de empresa](https://www.remotion.dev/license) |
| Transcribir videos sin subtítulos | **Opcional.** Usa tu llave de Groq u OpenAI en `~/.config/motion-architect/.env` y pagas según la tarifa de ese proveedor. Sin llave, igual analiza los frames |
| Claude Code | Necesita una cuenta de Claude con acceso a Claude Code. Revisa los planes en [claude.com/pricing](https://claude.com/pricing) |
| Música | La pones tú; usa música con licencia clara |

**Cómo no gastar de más:** no configures llave de transcripción si tus referencias traen subtítulos o si solo te importa el movimiento; usa Kokoro en vez de un servicio de voz de pago; renderiza en local, nunca en la nube.

## Marca de agua

Lo que sale de este estudio lleva por defecto una marca de agua de Starbots: el símbolo blanco, pequeño, con 60 % de opacidad, en la esquina inferior derecha y dentro de la zona segura. No está escondida: se controla en `studio/brand.json`.

```json
"watermark": {
  "enabled": true,
  "src": "brand/starbots-symbol-white-160.png",
  "opacity": 0.6,
  "size": 56,
  "position": "bottom-right",
  "margin": 40
}
```

| Campo | Qué hace |
|---|---|
| `enabled` | `false` la apaga en todos los renders |
| `src` | Imagen dentro de `studio/public/`. Pon tu logo ahí y cambia la ruta, por ejemplo `brand/mi-logo.png` |
| `opacity` | De 0 a 1 |
| `size` | Lado en píxeles sobre un lienzo de 1080; se escala solo en cada formato |
| `position` | `bottom-right`, `bottom-left`, `top-right` o `top-left` |
| `margin` | Separación del borde, en píxeles sobre 1080 |

En 9:16 respeta la interfaz de Reels y TikTok: no entra en el 14 % de arriba, en el 20 % de abajo ni en la columna de íconos de la derecha. `Root.tsx` la monta encima de todas las composiciones, así que no hay que agregarla a mano. También puedes pedírselo al agente: *"sin marca de agua"* o *"usa mi logo como marca de agua"*.

En el motor de Motion Canvas se configura en `engines/motion-canvas/src/theme.ts` → `marcaDeAgua` (`activa`, `opacidad`, `lado`). Para usar tu logo ahí, reemplaza `src/assets/starbots-symbol-white-160.png`.

## Estructura del repo

```
starbots-motion-studio/
├─ install.sh · install.ps1        instaladores (macOS/Linux · Windows)
├─ .claude-plugin/                 plugin y marketplace de Claude Code
├─ skills/starbots-motion/         el agente
│  ├─ SKILL.md                     método y tabla de qué leer en cada momento
│  ├─ references/                  intake, storyboard, tonos, marca, formatos, audio…
│  │  ├─ craft/                    criterio de animación (Emil Kowalski)
│  │  └─ oficio/                   9 guías nuevas de la edición Starbots
│  └─ engine/
│     ├─ vision/                   descarga, frames, cortes y transcripción de referencias
│     ├─ design/                   estilos, paletas y fuentes
│     └─ voice/                    narración local con Kokoro (modelos.py, narrar.py)
├─ agents/reference-analyst.md     subagente que analiza videos de referencia
├─ commands/                       /motion, /motion-render, /motion-voz, /motion-estilo
├─ studio/                         proyecto Remotion
│  ├─ brand.json                   tu marca, logo y marca de agua
│  ├─ presets/                     5 presets + aplicar.py
│  ├─ src/components/              KineticTitle, LogoReveal, Counter, CardStack, Caption, ImagePan, Watermark…
│  ├─ src/lib/                     motion.ts (curvas y springs), useScale.ts, voice.ts
│  ├─ src/compositions/            tus videos (Demo incluido)
│  └─ public/                      marca, referencias, música, SFX y voz
├─ engines/motion-canvas/          motor opcional para explainers largos por capítulos
├─ assets/                         hero del README, presets y logos de Starbots
├─ third_party/                    avisos y licencias de terceros
└─ THIRD_PARTY_NOTICES.md · NOTICE · LICENSE · CHANGELOG.md
```

## Preguntas frecuentes

<details>
<summary><b>¿Es gratis?</b></summary>

El estudio sí: código MIT, la voz y Motion Canvas son gratis y corren en tu compu. Lo que puede costar: Claude Code (necesitas una cuenta de Claude), Remotion si tu empresa tiene más de 3 personas, y la transcripción opcional con Groq u OpenAI. Detalle en [Costos](#costos).
</details>

<details>
<summary><b>¿Necesito saber After Effects o programar?</b></summary>

No. Le hablas como a un motion designer, apruebas el storyboard y revisas el preview. El código lo escribe Claude. Si sabes React, puedes abrir `studio/src/compositions/` y ajustar lo que quieras.
</details>

<details>
<summary><b>¿Se sube algo a internet?</b></summary>

Tus videos, imágenes, logos y renders no salen de tu compu. Lo que sí usa internet: descargar las referencias que pasas por link (yt-dlp), los modelos de voz una sola vez, las fuentes de Google Fonts al renderizar y, solo si pones una llave, la transcripción con Groq u OpenAI.
</details>

<details>
<summary><b>¿Puedo quitar la marca de agua o poner mi logo?</b></summary>

Sí. En `studio/brand.json` pon `"enabled": false` para quitarla, o cambia `"src"` por tu logo dentro de `studio/public/`. Ver [Marca de agua](#marca-de-agua).
</details>

<details>
<summary><b>¿Funciona en Windows?</b></summary>

Esta edición agrega `install.ps1` para Windows, y Remotion y Motion Canvas corren en Windows. El instalador de Windows es nuevo en la 1.0.0-starbots: si algo falla, abre un issue con lo que salió en PowerShell.
</details>

<details>
<summary><b>¿Remotion o Motion Canvas?</b></summary>

Remotion (`studio/`) para casi todo: reels, anuncios, intros, logos y piezas de 5 a 60 s en cuatro formatos. Motion Canvas (`engines/motion-canvas/`) para explainers de varios minutos por capítulos, donde la narración manda y conviene renderizar por partes con caché.
</details>

<details>
<summary><b>¿Qué tal suena la voz en español? ¿Puedo usar la mía?</b></summary>

Kokoro-82M es un modelo pequeño que corre en CPU, con tres voces en español. Escúchala antes de animar y, si un nombre se lee mal, agrégalo a `pronunciation` en el guion. Si prefieres tu voz o un locutor, pon tu WAV en `studio/public/` y el flujo de audio es el mismo.
</details>

<details>
<summary><b>¿Puedo usar los videos para clientes o con fines comerciales?</b></summary>

El código de este estudio es MIT. Para uso comercial revisa tres cosas: la [licencia de Remotion](https://www.remotion.dev/license) según el tamaño de tu empresa, la licencia de la música que pongas y, si usas un preset o una referencia, que el resultado no copie la obra de otra persona.
</details>

<details>
<summary><b>Ya tenía motion-architect instalado. ¿Choca?</b></summary>

No. Esta edición se instala como otro plugin (`starbots-motion-studio`) con su propia skill (`starbots-motion`). Busca el estudio en `$STARBOTS_MOTION_HOME` o `~/starbots-motion-studio` y, por compatibilidad, también en `$MOTION_ARCHITECT_HOME` y `~/motion-architect`. Si tienes los dos activos, `/motion` puede existir dos veces: desactiva uno con `/plugin`.
</details>

## Créditos y licencias

| Fuente | Autor | Licencia | Qué aporta |
|---|---|---|---|
| **[motion-architect](https://github.com/soyenriquerocha/motion-architect)** | **Enrique Rocha (@soyenriquerocha) · [tododeia.com](https://www.tododeia.com)** | **MIT** | **La obra base: el agente, el estudio de Remotion, los motores de visión y diseño, los comandos y el instalador** |
| [LottieFiles/motion-design-skill](https://github.com/LottieFiles/motion-design-skill) | LottieFiles | MIT | Conceptos de dirección: pilares, capas, arquetipos, cuatro actos |
| [Lob0Garou/opus-visual-motion-engine](https://github.com/Lob0Garou/opus-visual-motion-engine) | Yuri Queiroz Lobo | MIT | Cámara, cortes como *handoff*, settle-hold, determinismo |
| [charlie947/motion-graphics-skills](https://github.com/charlie947/motion-graphics-skills) | Charlie Hills | MIT | Catálogo de efectos y gráfica animada |
| [dylantarre/animation-principles](https://github.com/dylantarre/animation-principles) | Dylan Tarre | MIT | Principios de Disney aplicados a datos |
| [iart-ai/motion-design-skills](https://github.com/iart-ai/motion-design-skills) | iart.ai | MIT | Edición al beat y curva de tensión |
| [VisualxIntelligence/motion-tools-and-skills](https://github.com/VisualxIntelligence/motion-tools-and-skills) | Ahmed Albadri | MIT | Técnicas de render y revisión |
| [emilkowalski/skills](https://github.com/emilkowalski/skills) | Emil Kowalski | MIT | Criterio de animación y rendimiento |
| [0xS4N4TG/papercut-explainer](https://github.com/0xS4N4TG/papercut-explainer) | sanat | MIT | Estética del papel recortado (sin su kit) |
| [wheresryan22/anatomy](https://github.com/wheresryan22/anatomy) | Ryan | MIT | Criterio de dibujo isométrico (sin su kit) |
| [kokoro-onnx](https://github.com/thewh1teagle/kokoro-onnx) | thewh1teagle | MIT | Motor de voz local |
| [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) | hexgrad | Apache-2.0 | Modelo de voz (se descarga aparte) |
| [Motion Canvas](https://github.com/motion-canvas/motion-canvas) | motion-canvas | MIT | Motor opcional para explainers largos |
| [Remotion](https://www.remotion.dev) | Remotion | [Remotion License](https://www.remotion.dev/license) | Motor de video principal |
| Componentes que ya incluía el original | Bradley Bonanno, Next Level Builder, Shunit Haviv Hakimi, Kenney, unicae_games | MIT y CC0 | Ver [`third_party/NOTICES.md`](third_party/NOTICES.md) |

Versión fijada, qué se tomó y dónde quedó cada fuente: [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md). Textos completos de licencia: [`third_party/licenses/`](third_party/licenses/). La galería de inspiración [awesome-opus5-5-videos](https://github.com/yihui-dev/awesome-opus5-5-videos) solo se enlaza: no copiamos sus prompts ni sus videos.

## La serie Starbots Studio

Tres agentes para Claude Code, cada uno basado en un repo de Enrique Rocha y mejorado por Starbots:

| Repo | Qué hace |
|---|---|
| [starbots-video-editor](https://github.com/Lu1Startbots/starbots-video-editor) | Editor de reels que aprende tu estilo y edita con él |
| **starbots-motion-studio** (este) | Motion graphics de marca, todo local |
| [starbots-creative-studio](https://github.com/Lu1Startbots/starbots-creative-studio) | Director de arte con imagen, video y avatares con IA, con una ruta 100 % open source y local |

## Licencia

**MIT.** Ver [LICENSE](LICENSE): conserva el copyright de Enrique Rocha (@soyenriquerocha) y suma el de Starbots (Luis Rendón). El [NOTICE](NOTICE) del original se mantiene intacto. Los logos de Starbots identifican a Starbots: úsalos para dar crédito, no como tu marca. Remotion tiene su propia licencia (ver [Costos](#costos)).

---

<p align="center">
  <a href="https://starbots.dev">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/brand/starbots-lockup-purple-white-160.png">
      <source media="(prefers-color-scheme: light)" srcset="assets/brand/starbots-lockup-purple-black-160.png">
      <img alt="Starbots" src="assets/brand/starbots-lockup-purple-white-160.png" height="48">
    </picture>
  </a>
  <br>
  <sub>Hecho por <a href="https://starbots.dev">Starbots</a> · starbots.dev · basado en <a href="https://github.com/soyenriquerocha/motion-architect">motion-architect</a> de <a href="https://github.com/soyenriquerocha">Enrique Rocha</a> · Tododeia</sub>
</p>

<!-- marca-agua:inicio -->

---

<sub>Hecho por **Enrique Rocha (@soyenriquerocha)** · [tododeia.com](https://www.tododeia.com)⁠​‌‌​​‌​‌​‌‌‌​​‌​​​‌​‌‌​‌​​‌‌​​‌​​​‌‌​​‌​​​‌‌​‌​‌​​‌‌​‌‌‌​​‌‌​‌​‌​​‌‌​‌​‌​​‌‌​‌‌‌​​‌‌​‌‌‌⁠</sub>
<!-- marca-agua:fin -->

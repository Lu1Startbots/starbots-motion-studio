# Técnicas de producción: determinismo, revisión por frames, sonido y proceso

> **Procedencia.** Síntesis propia en español (edición Starbots), adaptada a Remotion y a la plantilla de
> Motion Canvas de este repo, de `docs/techniques.md` de
> [VisualxIntelligence/motion-tools-and-skills](https://github.com/VisualxIntelligence/motion-tools-and-skills)
> @ `2fae287` (MIT © 2026 Ahmed Albadri), que a su vez resume prácticas de muchos repos de motion hecho
> por agentes. No copiamos sus herramientas; aplicamos las ideas con las de este estudio.
> Licencia: `third_party/licenses/VisualxIntelligence-motion-tools-and-skills.txt`.

**Cuándo leerlo:** antes del primer render largo, cuando un render sale distinto dos veces seguidas,
y al cerrar una pieza (sonido, sonoridad, entrega).

## 1. Cada frame es una función pura del tiempo

Un frame depende solo de `frame` (Remotion) o del tiempo de la escena (Motion Canvas):

- Nada de `Math.random()` sin semilla → `random("clave-estable")` de Remotion.
- Nada de estado que se arrastra entre frames, `setTimeout`, `setInterval` ni animaciones CSS.
- Resortes, saltos y rebotes como fórmulas del tiempo (`spring()` de Remotion lo es), no como
  simulación paso a paso.
- **Animar "en doses":** si el estilo quiere sentirse hecho a mano, los personajes avanzan a 12 fps
  aparentes (`Math.floor(frame / 2) * 2`) pero la cámara y la luz se mueven en cada frame.
- **Parpadeos por frame, no por tiempo:** el ruido, el "boil" y el jitter se calculan con el índice de
  frame, con semilla por elemento, para que un objeto que se mueve no re-sortee todo lo demás.
- **Prueba de orden:** renderiza el mismo frame después de saltar hacia adelante y hacia atrás
  (`npx remotion still … --frame=120` dos veces, desde estudios recién abiertos) y compara.

## 2. Render: paralelo, reanudable y luego ffmpeg

- Remotion ya renderiza en paralelo (`--concurrency`, por defecto la mitad de los hilos). Súbelo con
  cuidado: más pestañas = más RAM.
- Para piezas largas, **renderiza por partes** (`--frames=0-899`, `--frames=900-1799`) y únelas con el
  concat de ffmpeg: un fallo no te obliga a empezar de cero. La plantilla de Motion Canvas
  (`engines/motion-canvas/`) ya trae render por capítulos con caché.
- **Grano y textura de película en la codificación final**, no en la página: el grano dibujado en cada
  frame vuelve el video incomprimible y lento de capturar.
- **4K desde un diseño de 1080p:** diseña en unidades `u` (`useScale`) y renderiza con `--scale=2`; los
  vectores y el texto ganan detalle.
- Entrega estándar: H.264, `yuv420p`, CRF 16–18 y `+faststart` para web.

## 3. Que el agente mire sus propios frames

El agente no puede ver un video, pero sí imágenes. Antes del render final:

| Revisión | Qué atrapa | Cómo en este estudio |
|---|---|---|
| Hoja de contactos de momentos elegidos | composición, color, ritmo general | stills en el inicio, medio y final de cada escena (`npx remotion still`) |
| Tira de frames seguidos | saltos, temblores, arcos rotos | stills cada 2 f en un tramo corto |
| Recorte a resolución completa | bordes de texto, líneas finas | still con `--scale=2` y mirar la zona |
| Frames a ambos lados de cada corte | cortes que vacían el cuadro | ver `camara-y-cortes.md` §7 |
| Tiempo de lectura | texto que no alcanza a leerse | ≈ 15 caracteres/s + 1.5 s, o 1.2 s por 8 palabras |
| Archivo final | sonoridad, frames negros | `ffmpeg -af ebur128` y `-vf blackdetect` |

**Separa constructor y juez:** una revisión hecha por alguien (o un sub-agente) que no escribió el
código encuentra más. Elige las revisiones que el trabajo necesita; no corras todo siempre.

## 4. Tiempo

- **Fija la rejilla musical antes del storyboard** (ver `ritmo-y-beat.md`).
- **Ubica cortes por contenido, no por segundos:** "el último beat antes de la primera palabra de esta
  frase" sobrevive a un re-timing de la voz; "en 4.2 s" no.
- **La voz manda en piezas con narración:** cada cifra aparece en su palabra hablada, con la
  estructura adelantándose ~6 frames (ver `audio-sync.md` y `engine/voice/`).
- **Lee una cosa a la vez:** escribe por plano qué debe entender el espectador y desde cuándo hasta
  cuándo. Acciones rápidas, significados lentos.
- **Toda escena declara cómo sale** (columna "Sale por" del storyboard).

## 5. Sonido

- **Sonoridad de entrega:** redes y web a **−14 LUFS** integrados, pico real −1 dBTP (dos pasadas de
  `loudnorm`). Broadcast (EBU R128) a −23 LUFS. Ver la receta en `audio-sync.md`.
- Cada efecto tiene un punto de sincronía: el *whoosh* en su paso, el *riser* en su golpe. Pasa el
  tiempo del evento visual y calcula el desfase desde el pico medido.
- Si no hay biblioteca, usa los SFX CC0 de `studio/public/sfx/` (ver `sfx-library.md`).

## 6. Proceso

- **Storyboard primero, con aprobación.** Ya es la regla de este estudio; no se escribe una escena sin
  storyboard aprobado.
- **Tres compuertas:** storyboard y frames clave → los 2–4 segundos más difíciles terminados como
  muestra → la pieza completa.
- **Wireframe primero:** cada beat como cajas sin color y texto con contorno; fija los tiempos con un
  still por beat y después viste con la marca sin mover la diagramación.
- **Archivo de hechos:** toda cifra, nombre o afirmación en pantalla vive en un `FACTS.md` con su
  fuente, y es la única fuente que el agente puede usar.
- **No clones la demo:** antes de abrir un ejemplo, escribe tu propio tratamiento; una pieza nueva debe
  diferir en al menos 4 de 6 dimensiones (estructura, apertura, plano firma, recorrido de cámara, forma
  de la música, final).
- **Las llaves nunca en el chat:** servicios pagos solo con variables de entorno o `.env` locales.
- **Acredita con honestidad:** qué escribió el agente, qué produjo los píxeles y el sonido.

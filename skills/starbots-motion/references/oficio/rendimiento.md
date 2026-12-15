# Rendimiento: renders rápidos y estables

> **Procedencia.** Síntesis propia en español (edición Starbots). Las reglas de propiedades baratas y
> caras vienen de *animation-performance* de [emilkowalski/skills](https://github.com/emilkowalski/skills)
> @ `c8a7962` (MIT © 2026 Emil Kowalski), escritas para interfaces web y aquí traducidas a render de video.
> Los datos sobre GPU, `--gl` y `--concurrency` son de la documentación oficial de Remotion
> ([Performance](https://www.remotion.dev/docs/performance), [GPU](https://www.remotion.dev/docs/gpu)).
> Licencia de Emil Kowalski: `third_party/licenses/emilkowalski-skills.txt`.

**Cuándo leerlo:** cuando un render tarda mucho más de lo esperado, cuando la vista previa va a
tirones, o antes de usar desenfoques, sombras y degradados en muchas capas.

## 1. Qué es barato y qué es caro

En video cada frame se captura de un navegador (Chromium sin pantalla). Lo que cuesta en una web
también cuesta aquí, multiplicado por cada frame.

| Costo | Propiedades | En la práctica |
|---|---|---|
| Barato | `transform`, `opacity` | úsalas por defecto para mover, escalar y aparecer |
| Medio | `filter`, `clip-path`, `background-color` | bien con moderación |
| Repinta cada frame | `box-shadow`, `border-radius` animado, `color` | evita animarlas; si la sombra se mueve, mueve un elemento con la sombra ya pintada |
| Recalcula el diseño | `width`, `height`, `top`, `left`, `margin`, `padding` | no las animes; usa `transform: scale()` / `translate()` |

Reglas:

1. `transform` y `opacity` por defecto. Cualquier otra cosa necesita un motivo.
2. **Desenfoque animado ≤ 20 px.** Para suavizar un fundido bastan 2–5 px. `enterStyle` de
   `lib/motion.ts` usa 8 px: está bien para pocas piezas a la vez, no para 40.
3. Nada de variables CSS heredadas que cambian cada frame en un contenedor con muchos hijos: obligan a
   recalcular el estilo de todos. Escribe el `transform` directo en el elemento que se mueve.
4. Nombra la causa antes de "optimizar". "Le puse `will-change` y parece mejor" no es un diagnóstico.

## 2. La GPU en Remotion

Según la documentación de Remotion, estos efectos usan la GPU: WebGL (Three.js, Skia), canvas 2D,
`box-shadow`, `text-shadow`, `linear-gradient`, `radial-gradient`, `filter: blur()` y
`filter: drop-shadow()`. En el estudio suelen ir bien, pero **en render sin pantalla Chromium
desactiva la GPU** y esos efectos se vuelven lentos.

- Si un render con mucho desenfoque o WebGL es lentísimo, prueba `--gl=angle`, la opción que la
  documentación de Remotion recomienda para usar la GPU: `npx remotion render src/index.ts Demo-landscape out/demo.mp4 --gl=angle`.
- Reemplaza efectos caros y estáticos por **una imagen precalculada** (un PNG del resplandor o de la
  sombra) en `public/`.
- `Background` de este estudio usa degradados radiales: es una capa, está bien. Diez capas así por
  escena, no.

## 3. Concurrencia y memoria

- `--concurrency` define cuántas pestañas renderizan en paralelo (máximo: hilos del CPU; acepta
  porcentajes como `50%`). Usa `npx remotion benchmark` para encontrar el valor óptimo de tu máquina.
- Más concurrencia = más RAM. Si el render se cae sin error claro, bájala.
- `--image-format=jpeg` (por defecto) es más rápido que `png`; usa PNG solo si necesitas transparencia.

## 4. Fuentes e imágenes

- Carga solo los pesos y subconjuntos que usas (`loadFont("normal", { weights: [...], subsets: ["latin"] })`).
  Cargar todas las variantes puede hacer que el render espere de más.
- Para renders sin internet, guarda las `.woff2` en `studio/public/fonts/` y cárgalas con
  `@remotion/fonts`.
- Imágenes con `<Img>` (no `<img>`): Remotion espera a que carguen antes de capturar el frame.
  Ajústalas al tamaño que se ven; un PNG de 6000 px escalado a 300 px se decodifica igual en cada
  pestaña.

## 5. Síntomas → causa → arreglo

| Síntoma | Causa probable | Arreglo |
|---|---|---|
| Render muy lento con blur o sombras | GPU desactivada en headless | `--gl=angle` o imagen precalculada |
| Texto que "vibra" 1 px al terminar | transformación identidad que se queda | `transform: "none"` al asentarse |
| Retícula que parpadea | desplazamiento de medio píxel | mover en píxeles enteros |
| Vista previa a tirones pero render bien | normal: el estudio dibuja en vivo | baja la resolución de vista previa |
| El render se cae a mitad | poca RAM | baja `--concurrency`, renderiza por partes (`--frames`) |

# Ritmo: cortar al beat, rampas de velocidad y curva de tensión

> **Procedencia.** Síntesis propia en español (edición Starbots), adaptada a Remotion, de la guía
> *beat-sync-editing* de [iart-ai/motion-design-skills](https://github.com/iart-ai/motion-design-skills)
> @ `3c129f7` (MIT © 2026 iart.ai), conocida a través de
> [VisualxIntelligence/motion-tools-and-skills](https://github.com/VisualxIntelligence/motion-tools-and-skills) @ `2fae287`.
> Fórmula de frames por beat, rejilla de subdivisiones, tipos de corte y curva Establecer → Desarrollar →
> Clímax → Resolver: de iart.ai. Redacción, tablas a 30 fps y código: nuestros.
> Licencia: `third_party/licenses/iart-ai-motion-design-skills.txt`.

**Cuándo leerlo:** cuando hay música, cuando el ritmo "se arrastra" o "se siente cortado", y antes de
fijar los `durationInFrames` del storyboard. Complementa `audio-sync.md` (que trata la voz).

## 1. La rejilla: BPM → frames

```
frames_por_beat = (60 / BPM) × fps
```

A 120 BPM y 30 fps: 15 frames por beat. Corta en **frases** (cada 2, 4 u 8 beats), no en cada beat, o
el montaje se vuelve frenético. El momento visual más grande cae en el *drop*.

| Subdivisión (120 BPM, 30 fps) | ms | frames | Uso |
|---|---|---|---|
| 1 beat (negra) | 500 | 15 | rejilla principal de cortes |
| ½ beat (corchea) | 250 | 7.5 | acentos, flashes |
| ¼ beat (semicorchea) | 125 | 3.75 | golpes, tartamudeos |
| 1 compás (4 beats) | 2000 | 60 | límite de sección |

Los cortes estructurales van en beat o compás; los acentos pueden ir a la corchea.

```ts
// studio/src/lib: puntos de corte en beat (redondeados a frame entero)
export const beatFrames = (bpm: number, fps: number, cada = 4, cuantos = 16) =>
  Array.from({ length: cuantos }, (_, i) => Math.round(i * ((60 / bpm) * fps) * cada));
// beatFrames(120, 30) → [0, 60, 120, 180, …]
```

Si una escena necesita más aire, agrégale **beats enteros**, nunca fracciones: así todo lo que viene
después sigue en la rejilla. Si el BPM no se conoce, pídelo o míralo en la ficha de la pista; no lo
inventes.

## 2. Personalidad → ritmo de corte

| Personalidad | Corta cada | Familia de transición | Retiempo |
|---|---|---|---|
| Juguetona | 4 beats, acentos sincopados | match cuts, látigos rápidos | rampas ligeras |
| Premium | 8–16 beats, sostenes largos | corte duro + algún fundido | rampas lentas y suaves |
| Corporativa | 8 beats, estable | corte duro limpio | mínimo |
| Enérgica | 1–2 beats en el clímax | cortes duros, látigos, snaps | rampas agresivas en el beat |

## 3. Esconder la costura

- **Corta en la acción.** Un corte a mitad de un movimiento se esconde; uno entre dos cuadros quietos
  se anuncia. Iguala dirección y velocidad a ambos lados (ver `camara-y-cortes.md`).
- **Por defecto, corte duro.** Lo demás solo si está motivado:

| Corte | Qué se alinea | Señal | Desfase típico (30 fps) |
|---|---|---|---|
| Duro | nada | neutro, el 90 % de las veces | 0 |
| Match cut | forma, posición o vector de movimiento | transformación | 0 (±1–2 f) |
| J-cut | el audio de B entra antes que su imagen | empuja hacia adelante | audio 4–12 f antes |
| L-cut | el audio de A sigue bajo la imagen de B | suaviza el cambio | audio 12–24 f después |
| Látigo / blur | dirección del desenfoque | energía | 6–10 f de mezcla |
| Rampa de velocidad | no es corte: retiempo | impacto | el golpe cae en el beat |

En Remotion, el J/L-cut es mover el `<Audio>` o la `<Sequence>` de audio unos frames respecto de la
`<Sequence>` de imagen.

## 4. Rampas de velocidad (impacto)

Rampa *hacia* el golpe con cámara lenta y vuelve a velocidad normal:

```
0–20 f   100 %   (carrera)
20–28 f  baja a 25 %  (anticipación)
28 f     IMPACTO en el beat
28–40 f  vuelve a 100 %  (liberación)
```

En Remotion se hace remapeando el tiempo de la escena hija con una curva monótona (integra la
velocidad) y pasándole ese frame a la animación (`<Freeze>` o un `frame` calculado como prop). Mantén
el desenfoque de movimiento constante durante la rampa o la parte lenta se ve entrecortada.

## 5. La curva de tensión

```
Establecer → Desarrollar → Clímax → Resolver
sostenes largos   cortes que se acortan   lo más rápido + el drop   respiro
```

| Fase | Corta cada | Duración media de plano | Tensión |
|---|---|---|---|
| Establecer | 8–16 beats | la más larga | baja |
| Desarrollar | 8 → 4 beats | se acorta | sube |
| Clímax | 1–2 beats | la más corta | pico |
| Resolver | 8+ beats | larga otra vez | descarga |

El error clásico es un ritmo uniforme. La energía es la **derivada** de la frecuencia de corte:
acelera hacia el clímax y deja un beat de descanso después.

## 6. Una sola línea de tiempo manda

Imagen, música, efectos de sonido y subtítulos leen el mismo archivo de cues (p. ej. el
`timeline.json` que genera `engine/voice/narrar.py`). Si mueves un cue, todo se mueve con él. Coloca
cada efecto de sonido por su **pico medido**, no por el inicio del archivo (ver `sfx-library.md`).

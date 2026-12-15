# Audio y sincronía

El audio es opcional. Una pista de fondo bien elegida y pocos SFX en los momentos clave suelen ser mejor que el silencio, pero menos es más.

## De dónde sale
- **SFX incluidos (CC0)** en `studio/public/sfx/`: `interface/` (clicks, switches, drops), `impact/` (golpes, campanas), `ui/`, `casino/` y `keyboard/` (teclas sueltas para animaciones de tipeo). El índice con usos recomendados y riesgo de agudos está en `sfx-library.md`. Úsalos con `staticFile("sfx/impact/impactSoft_medium_000.ogg")`.
- **Música**: la pone la persona en `studio/public/music/`. Si no tiene, sugiérele bibliotecas con licencia clara. Nunca descargues música con derechos de una plataforma para meterla en el video.

## En Remotion
```tsx
import { Audio, Sequence, staticFile, interpolate } from "remotion";
<Audio src={staticFile("music/track.mp3")} volume={(f) => interpolate(f, [0, 15, DUR - 20, DUR], [0, 0.6, 0.6, 0], { extrapolateRight: "clamp" })} />
<Sequence from={72}><Audio src={staticFile("sfx/whoosh.ogg")} volume={0.5} /></Sequence>
```

## Sincronizar con el beat
- Si conoces los BPM: `frames_por_beat = 30 * 60 / bpm` (120 bpm = 15 frames). Alinea los cortes y las entradas a múltiplos de eso.
- Para ver la energía de la pista y ubicar los golpes, localmente con ffmpeg:
  `ffmpeg -i track.mp3 -af "astats=metadata=1:reset=15,ametadata=print:key=lavfi.astats.Overall.RMS_level" -f null - 2>&1 | grep RMS | head`
- Los cortes grandes van en los golpes fuertes. Los staggers chicos pueden ir a la corchea (la mitad del beat).

## Narración local gratis (edición Starbots)

`engine/voice/` genera la voz en off en tu CPU con **Kokoro-82M** (pesos Apache-2.0) a través de
**kokoro-onnx** (MIT). No usa servicios pagos ni manda el guion a ningún lado. Los modelos (~354 MB) se
descargan una sola vez a la caché del usuario, con verificación SHA-256, y nunca entran al repo.

```bash
python -m pip install -r <skill-dir>/engine/voice/requirements.txt
python <skill-dir>/engine/voice/modelos.py                      # descarga y verifica (una vez)
python <skill-dir>/engine/voice/narrar.py guion.json --solo-texto   # revisa cómo se corta el guion
python <skill-dir>/engine/voice/narrar.py guion.json            # → studio/public/voice/
```

- **Guion:** JSON con `segments` (`id` + `text`), voz (`ef_dora` femenina, `em_alex` y `em_santa`
  masculinas en español), `speed` (0.8–1.1), pausas (`lead`, `gap`, `pauseAfter`, `tail`) y una tabla
  `pronunciation` para nombres propios ("Starbots" → "Stárbots"). Ejemplo: `engine/voice/ejemplo.json`.
- **Salida:** `narracion.wav` (24 kHz), `timeline.json` (inicio y fin de cada segmento y frase en
  segundos y en frames) y `narracion.srt`.
- **La voz manda:** el script nunca acelera ni recorta una frase. El video se ajusta a la voz:
  `durationInFrames` de la composición = `timeline.durationInFrames`; cada escena usa
  `segmentFrames(t, "id")` y cada aparición clave `cueFrame(t, "palabra") - 6` (la imagen se adelanta
  ~6 frames a la palabra). Ayudas en `studio/src/lib/voice.ts`.
- **Caché:** cada frase se guarda por hash (texto + voz + velocidad). Si cambias una frase, solo esa se
  vuelve a sintetizar.
- **Sonoridad:** el WAV sale normalizado por pico; la sonoridad final (−14 LUFS para redes) se fija al
  mezclar con la música (ver abajo).
- **Calidad:** Kokoro en español es correcta pero no perfecta (hay pocas voces). Escucha el WAV antes de
  animar y corrige con `pronunciation` o reescribiendo la frase. Para la voz real de una persona,
  grábala y usa la misma idea: medir y ajustar el video a la voz.

### Sonoridad de entrega

Después del render, normaliza a −14 LUFS integrados con pico real de −1 dB (redes y web):

```bash
ffmpeg -i out/video.mp4 -c:v copy -af loudnorm=I=-14:TP=-1:LRA=11 -c:a aac -b:a 192k out/video-final.mp4
```

Para el ritmo musical (BPM, frases, rampas) lee `oficio/ritmo-y-beat.md`.

## SFX con criterio
- Uno por evento importante (reveal, logo, CTA), no uno por cada cosa que se mueve.
- Whoosh suave en transiciones, click en taps simulados, impacto grave en el logo.
- Volumen de SFX entre 0.3 y 0.6, con la música por debajo (0.4–0.6) cuando hay voz.

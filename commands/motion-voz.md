---
description: Genera una voz en off local y gratis (Kokoro-82M) a partir de un guion, con WAV, tiempos por frase y subtítulos SRT.
argument-hint: "<texto o ruta a guion.json> [--voz ef_dora|em_alex|em_santa] [--velocidad 0.95]"
---

Genera la narración con el motor local de la skill `starbots-motion`: $ARGUMENTS

1. Si te dieron texto suelto, escribe `studio/storyboards/<id>-guion.json` con un segmento por escena (ids cortos y estables, como `hook`, `reveal`, `cta`). Formato y opciones en `references/audio-sync.md`; ejemplo en `<skill-dir>/engine/voice/ejemplo.json`. Agrega a `pronunciation` los nombres propios que Kokoro pueda leer mal.
2. Revisa el corte sin generar audio: `python <skill-dir>/engine/voice/narrar.py <guion> --solo-texto`.
3. Si faltan dependencias o modelos, dilo en una línea y propone: `python -m pip install -r <skill-dir>/engine/voice/requirements.txt` y `python <skill-dir>/engine/voice/modelos.py` (descarga única de ~354 MB a la caché del usuario).
4. Genera: `python <skill-dir>/engine/voice/narrar.py <guion>` → `studio/public/voice/narracion.wav`, `timeline.json` y `narracion.srt`.
5. Entrega la duración total, los segundos por segmento y recuerda que el video se ajusta a la voz (`studio/src/lib/voice.ts`). Pídele a la persona que escuche el WAV antes de animar.

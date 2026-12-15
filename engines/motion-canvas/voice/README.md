# voice/

Aquí va la narración del explainer. La carpeta empieza vacía a propósito: los WAV no se suben al repo.

Desde la raíz del repo:

```bash
python skills/starbots-motion/engine/voice/narrar.py tu-guion.json --out engines/motion-canvas/voice
```

Eso deja `narracion.wav`, `timeline.json` y `narracion.srt`. Después, desde `engines/motion-canvas/`:

```bash
npm run voz      # pasa las duraciones de timeline.json a src/film/capitulos.json
npm run render   # si existe voice/narracion.wav, la une al video a −14 LUFS
```

Ver `../README.md` y `skills/starbots-motion/references/audio-sync.md`.

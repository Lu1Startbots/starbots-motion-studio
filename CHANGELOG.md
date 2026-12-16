# Cambios

Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/). Las versiones de la edición Starbots llevan el sufijo `-starbots`.

## Sin publicar — 2026-12-16

### Cambiado
- El README principal ahora está en inglés (`README.md`); el español pasa a `README.es.md`. El bloque `marca-agua` del autor original se copia tal cual al final del README en inglés y sigue intacto en el español.
- Hero y panel de presets en inglés y animados: `assets/hero-*-en.svg` (las palabras Move, Animate y Render se turnan) y `assets/presets-en.svg` (un anillo recorre los cinco presets y el comando muestra su id), cada uno con su versión `-static` para quien prefiere menos movimiento.
- Composición `DemoEn` (`studio/src/compositions/DemoEn.tsx`): la demo de referencia en inglés, con la misma estructura que `Demo`. Su render en `docs/demo-en.gif` es el que muestra el README en inglés; `docs/demo.gif` sigue en el README en español.

## 1.0.0-starbots — 2026-12-15

Primera versión de **Starbots Motion Studio**, la edición Starbots de [motion-architect](https://github.com/soyenriquerocha/motion-architect) `0.2.0` (pin `7ccfd680cba21fccb9d301f12cef32636508d94d`) de Enrique Rocha (@soyenriquerocha), MIT.

### Agregado
- **Pack de oficio** en `skills/starbots-motion/references/oficio/`: nueve guías en español (dirección, cámara y cortes, ritmo y beat, efectos y gráficas, técnicas de render, rendimiento, papel recortado, isométrico técnico, inspiración), cada una con su procedencia y licencia.
- **Presets de estilo** en `studio/presets/`: `starbots`, `papel-recortado`, `tipografia-cinetica`, `infografia-datos` y `lanzamiento-producto`, con colores, fuentes, reglas de movimiento y el script `aplicar.py` (`--lista`, `--dry-run`).
- **Marca de agua** configurable (`studio/src/components/Watermark.tsx` + `brand.json` → `watermark`), activada por defecto con el símbolo de Starbots y montada en todas las composiciones desde `Root.tsx`. Respeta las zonas seguras de 9:16.
- **Narración local gratis** con Kokoro-82M (`skills/starbots-motion/engine/voice/`): `modelos.py` descarga y verifica los modelos por SHA-256; `narrar.py` genera WAV, `timeline.json` y SRT, con caché por frase. Ayudas `segmentFrames` y `cueFrame` en `studio/src/lib/voice.ts`.
- **Motor opcional de Motion Canvas** (`engines/motion-canvas/`): plantilla de explainer por capítulos con render en caché por capítulo, muestras de revisión, unión con la voz a −14 LUFS y verificación con ffprobe.
- Comandos nuevos `/motion-voz` y `/motion-estilo`; `/motion` acepta `--preset` y `--voz`.
- Instalador para Windows `install.ps1` y opción `--voz` en `install.sh`.
- Hero animado del README en modo oscuro y claro, con versiones estáticas para quien prefiere menos movimiento.
- `THIRD_PARTY_NOTICES.md` y `third_party/licenses/` con la licencia completa de cada fuente nueva.
- `README.en.md` completo.

### Cambiado
- La skill pasa de `skills/motion-architect/` a `skills/starbots-motion/` (`name: starbots-motion`). El estudio se busca primero en `$STARBOTS_MOTION_HOME` y `~/starbots-motion-studio`, y se mantienen `$MOTION_ARCHITECT_HOME` y `~/motion-architect` por compatibilidad.
- Plugin y marketplace se llaman `starbots-motion-studio` (versión `1.0.0`).
- Marca por defecto del estudio: identidad Starbots (negro tinta, violetas, Sora + Geist) y `LogoReveal` usa el logo de `brand.json` → `logo` cuando existe.
- `/motion-render` recuerda revisar la marca de agua antes de renderizar.

### Se mantiene
- Todo el flujo, los componentes, el motor de visión, el motor de diseño, los SFX y los avisos de autoría del original (bloques `marca-agua`, encabezados `Copyright` con id `er-22575577`, LICENSE y NOTICE originales).

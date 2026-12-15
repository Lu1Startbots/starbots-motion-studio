# Starbots Motion Studio

Edición Starbots de [motion-architect](https://github.com/soyenriquerocha/motion-architect) de Enrique Rocha (@soyenriquerocha), MIT. Este repo es un estudio de motion graphics con Remotion (`studio/`), un motor opcional de Motion Canvas (`engines/motion-canvas/`) y un plugin de Claude Code (`skills/`, `agents/`, `commands/`).

- Cuando la persona pida una animación, un video o un motion graphic, usa la skill `starbots-motion` y sigue su flujo: intake → referencias → marca → storyboard aprobado → build → stills → preview → render.
- Las composiciones viven en `studio/src/compositions/` y se registran en `studio/src/compositions/index.ts`. `Root.tsx` les pone la marca de agua a todas.
- La marca está en `studio/brand.json` (incluye `watermark` y `logo`). Los presets de estilo están en `studio/presets/` y se aplican con `python presets/aplicar.py <id>` desde `studio/`.
- Los componentes reutilizables están en `studio/src/components/`, las curvas y springs en `studio/src/lib/motion.ts` y las ayudas de narración en `studio/src/lib/voice.ts`.
- Guías de oficio en `skills/starbots-motion/references/oficio/`: lee solo la que el momento necesita (la tabla está en `SKILL.md`).
- Narración local: `skills/starbots-motion/engine/voice/` (Kokoro-82M). Los modelos van a la caché del usuario, nunca al repo.
- Antes de renderizar: `cd studio && npx tsc --noEmit`.
- Todo corre local. Los renders van en `studio/out/` y `engines/motion-canvas/output/`, que están en .gitignore.
- No borres ni edites los avisos de autoría de Enrique Rocha (encabezados `Copyright`, ids `er-…` ni el bloque `marca-agua` del README y del NOTICE).

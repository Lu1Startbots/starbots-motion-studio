---
description: Lista o aplica un preset de estilo de Starbots Motion Studio (papel recortado, tipografía cinética, infografía de datos, lanzamiento de producto, Starbots).
argument-hint: "[starbots|papel-recortado|tipografia-cinetica|infografia-datos|lanzamiento-producto]"
---

Preset pedido: $ARGUMENTS

1. Encuentra `studio/` (ver la skill `starbots-motion`). Si no dieron preset, corre `python presets/aplicar.py --lista` desde `studio/` y muestra la lista con una línea de cuándo usar cada uno.
2. Si dieron uno, primero `python presets/aplicar.py <id> --dry-run` y resume en dos líneas qué cambia (colores y fuentes). Luego aplícalo sin `--dry-run`.
3. Corre `npx tsc --noEmit` en `studio/`. Si la fuente nueva no existe en `@remotion/google-fonts`, explica el error en una frase y vuelve al preset anterior.
4. Recuerda las reglas de movimiento del preset (las imprime el script) y la guía de oficio que le corresponde (tabla en `references/brand.md`).

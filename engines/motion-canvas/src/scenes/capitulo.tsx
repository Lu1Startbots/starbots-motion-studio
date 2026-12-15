// Copyright (c) 2026 Starbots (Luis Rendón)
// SPDX-License-Identifier: MIT
// Capítulo de ejemplo 2: tres pasos que entran en el momento en que la voz los nombra.
// Sin narración usa los segundos de respaldo (tercer argumento de cue).
import {makeScene2D} from '@motion-canvas/2d';
import {all} from '@motion-canvas/core';
import {capitulo, cue} from '../film/capitulos';
import {aparecer, cambiar, en, marco, tarjeta, terminar, texto} from '../film/ui';
import {theme as t} from '../theme';

export default makeScene2D(function* (view) {
  const c = capitulo('C02');
  const f = marco(view, c, 'Tres pasos.', 'Cada paso aparece cuando la narración lo menciona.');

  const pasos = [
    tarjeta('Define', 'Qué tiene que\nentender la persona.', -560, 70),
    tarjeta('Construye', 'Una escena por idea,\ncon su capítulo.', 0, 70),
    tarjeta('Revisa', 'Stills, ritmo y voz\nantes del render.', 560, 70),
  ];
  pasos.forEach(p => {
    p.nodo.opacity(0);
    f.cuerpo.add(p.nodo);
  });
  const nota = texto('El video se ajusta a la voz, nunca al revés.', 0, 360, 36, undefined, 'center', 600, t.lavanda);
  nota.opacity(0);
  f.cuerpo.add(nota);

  yield* en(cue(c, 'Primero', 0.8));
  yield* aparecer(pasos[0].nodo);
  yield* en(cue(c, 'Después', 2.4));
  yield* aparecer(pasos[1].nodo);
  yield* en(cue(c, 'Al final', 4.0));
  yield* aparecer(pasos[2].nodo);
  yield* en(cue(c, 'voz', 5.6));
  yield* all(aparecer(nota), cambiar(f.cabeza, 'Tres pasos, un ritmo.'));
  yield* terminar(f.cuerpo, c);
});

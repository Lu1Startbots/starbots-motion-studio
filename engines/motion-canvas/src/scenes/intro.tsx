// Copyright (c) 2026 Starbots (Luis Rendón)
// SPDX-License-Identifier: MIT
// Capítulo de ejemplo 1: el hook. Reemplaza los textos por los del guion.
import {makeScene2D, Rect} from '@motion-canvas/2d';
import {all} from '@motion-canvas/core';
import {capitulo, cue} from '../film/capitulos';
import {acercar, aparecer, en, marco, terminar, texto} from '../film/ui';
import {theme as t} from '../theme';

export default makeScene2D(function* (view) {
  const c = capitulo('C01');
  const f = marco(view, c, 'Una idea por pantalla.', 'Esta plantilla arma explainers largos, capítulo por capítulo.');
  f.cabeza.opacity(0);
  f.sub.opacity(0);

  const frase = texto('Explica algo difícil\ncon calma.', 0, 90, 120, 1720, 'left', 800);
  const subrayado = new Rect({width: 0, height: 10, x: -860, y: 230, offset: [-1, 0], radius: 5, fill: t.acento});
  frase.opacity(0);
  f.cuerpo.add([frase, subrayado]);

  yield* all(aparecer(f.cabeza), aparecer(f.sub, 0.6));
  yield* en(cue(c, 'difícil', 1.2));
  yield* aparecer(frase, 0.6);
  yield* subrayado.width(640, 0.6);
  yield* acercar(f.raiz, 1.04, 1.4);
  yield* terminar(f.cuerpo, c);
});

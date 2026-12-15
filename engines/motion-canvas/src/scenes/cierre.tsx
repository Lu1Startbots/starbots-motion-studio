// Copyright (c) 2026 Starbots (Luis Rendón)
// SPDX-License-Identifier: MIT
// Capítulo de ejemplo 3: cierre con símbolo, nombre y una línea. Lo accesorio se va
// para que el último frame quede limpio.
import {Img, makeScene2D} from '@motion-canvas/2d';
import {all, easeOutBack} from '@motion-canvas/core';
import simbolo from '../assets/starbots-symbol-purple-160.png';
import {capitulo, cue} from '../film/capitulos';
import {aparecer, en, marco, terminar, texto} from '../film/ui';

export default makeScene2D(function* (view) {
  const c = capitulo('C03');
  const f = marco(view, c, 'Listo para tu historia.', 'Cambia el tema, los capítulos y la voz; el resto ya funciona.');

  const logo = new Img({src: simbolo, width: 200, height: 200, y: 40, scale: 0.6, opacity: 0});
  const nombre = texto('Tu marca', 0, 220, 64, undefined, 'center', 800);
  const linea = texto('Una línea que se lee dos veces.', 0, 300, 34, undefined, 'center', 400);
  nombre.opacity(0);
  linea.opacity(0);
  f.cuerpo.add([logo, nombre, linea]);

  yield* en(cue(c, 'marca', 0.6));
  yield* all(logo.opacity(1, 0.5), logo.scale(1, 0.7, easeOutBack));
  yield* aparecer(nombre);
  yield* aparecer(linea);
  yield* all(f.cabeza.opacity(0, 0.4), f.sub.opacity(0, 0.4));
  yield* terminar(f.cuerpo, c);
});

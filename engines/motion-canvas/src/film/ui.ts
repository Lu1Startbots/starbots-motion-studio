// Copyright (c) 2026 Starbots (Luis Rendón)
// SPDX-License-Identifier: MIT
// Piezas reutilizables de la plantilla. Todo se diseña sobre un lienzo lógico de
// 1920 × 1080: marco() escala la raíz al tamaño real del render (720p, 1080p, 4K).
import {Circle, Img, Node, Rect, Txt, View2D} from '@motion-canvas/2d';
import {all, easeInOutCubic, easeOutCubic, useThread, waitFor} from '@motion-canvas/core';
import simbolo from '../assets/starbots-symbol-white-160.png';
import {theme as t} from '../theme';
import {type Capitulo, indice} from './capitulos';

export const ANCHO = 1920;
export const ALTO = 1080;

type Alineacion = 'left' | 'center' | 'right';

export function texto(valor: string, x = 0, y = 0, tam = 36, ancho?: number, alinear: Alineacion = 'center',
                      peso = 400, color = t.texto) {
  return new Txt({
    text: valor, x, y, fontFamily: t.fuente, fontSize: tam, fontWeight: peso, fill: color,
    lineHeight: tam * 1.25, ...(ancho ? {width: ancho, textAlign: alinear} : {}),
  });
}

export function panel(w: number, h: number, x = 0, y = 0) {
  return new Rect({width: w, height: h, x, y, radius: 28, fill: t.superficie, stroke: t.linea, lineWidth: 2});
}

export function tarjeta(titulo: string, detalle: string, x = 0, y = 0, w = 500, h = 320) {
  const nodo = panel(w, h, x, y);
  const punto = new Circle({width: 18, height: 18, x: -w / 2 + 54, y: -h / 2 + 56, fill: t.acento});
  const cabeza = texto(titulo, 0, -20, 44, w - 80, 'left', 800);
  const cuerpo = texto(detalle, 0, h / 2 - 70, 30, w - 80, 'left', 400, t.tenue);
  nodo.add([punto, cabeza, cuerpo]);
  return {nodo, cabeza, cuerpo, punto};
}

/**
 * Marco común de cada capítulo: fondo, resplandor, encabezado con el número de
 * capítulo, titular y subtítulo, y la marca de agua. Devuelve `cuerpo` para el contenido.
 */
export function marco(view: View2D, c: Capitulo, titular: string, subtitulo: string) {
  view.fill(t.fondo);
  const raiz = new Node({scale: view.width() / ANCHO});
  view.add(raiz);
  raiz.add(new Circle({width: 1500, height: 1500, x: 760, y: -720, fill: t.profundo, opacity: 0.18}));
  raiz.add(new Circle({width: 1100, height: 1100, x: -980, y: 860, fill: t.violeta, opacity: 0.1}));
  raiz.add(new Rect({width: 10, height: 30, x: -855, y: -455, radius: 5, fill: t.acento}));
  raiz.add(texto(`${indice(c)}   ·   ${c.titulo.toUpperCase()}`, -380, -455, 24, 900, 'left', 600, t.tenue));
  const cabeza = texto(titular, 0, -320, 76, 1720, 'left', 800);
  const sub = texto(subtitulo, 0, -232, 34, 1720, 'left', 400, t.tenue);
  const cuerpo = new Node({});
  raiz.add([cabeza, sub, cuerpo]);
  if (t.marcaDeAgua.activa) {
    // Va fuera de `raiz` para que los movimientos de cámara (acercar) no la muevan.
    const lado = t.marcaDeAgua.lado;
    const capa = new Node({scale: view.width() / ANCHO});
    capa.add(new Img({src: simbolo, width: lado, height: lado, x: ANCHO / 2 - 60 - lado / 2,
                      y: ALTO / 2 - 50 - lado / 2, opacity: t.marcaDeAgua.opacidad}));
    view.add(capa);
  }
  return {raiz, cuerpo, cabeza, sub};
}

/** Espera hasta el segundo `s` del capítulo (no hace nada si ya pasó). */
export function* en(s: number) {
  yield* waitFor(Math.max(0, s - useThread().time()));
}

/** Entrada estándar: sube 24 px y aparece. */
export function* aparecer(nodo: Node, dur = 0.5) {
  const y = nodo.y();
  nodo.opacity(0);
  nodo.y(y + 24);
  yield* all(nodo.opacity(1, dur), nodo.y(y, dur, easeOutCubic));
}

/** Cambia un texto con un fundido corto. */
export function* cambiar(etiqueta: Txt, valor: string, dur = 0.25) {
  yield* etiqueta.opacity(0, dur);
  etiqueta.text(valor);
  yield* etiqueta.opacity(1, dur);
}

/** Push-in lento de toda la raíz (cámara = contenedor). */
export function* acercar(raiz: Node, hasta = 1.06, dur = 1.2) {
  const base = raiz.scale.x();
  yield* raiz.scale(base * hasta, dur, easeInOutCubic);
}

/** Cierra el capítulo: desvanece el cuerpo y termina EXACTAMENTE en c.duracion. */
export function* terminar(cuerpo: Node, c: Capitulo) {
  yield* en(c.duracion - 0.35);
  yield* cuerpo.opacity(0, 0.25);
  yield* en(c.duracion);
}

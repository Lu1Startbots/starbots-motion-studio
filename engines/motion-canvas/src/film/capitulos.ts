// Copyright (c) 2026 Starbots (Luis Rendón)
// SPDX-License-Identifier: MIT
// Los capítulos del explainer viven en capitulos.json: lo leen las escenas (aquí) y
// scripts/render.mjs (en Node). Con narración, `npm run voz` reescribe duraciones y
// cues desde voice/timeline.json (salida de engine/voice/narrar.py).
import data from './capitulos.json';

export interface Cue {
  texto: string;
  /** segundos desde el inicio del capítulo */
  inicio: number;
  fin: number;
}

export interface Capitulo {
  id: string;
  titulo: string;
  /** nombre del archivo de la escena en src/scenes, sin extensión */
  escena: string;
  /** segundos; la escena dura exactamente esto */
  duracion: number;
  cues: Cue[];
}

export const FPS: number = data.fps;
export const capitulos: Capitulo[] = data.capitulos as Capitulo[];

export function capitulo(id: string): Capitulo {
  const found = capitulos.find(c => c.id === id);
  if (!found) throw new Error(`No existe el capítulo ${id} en capitulos.json`);
  return found;
}

/** Número de capítulo "01 / 03" para el encabezado. */
export function indice(c: Capitulo): string {
  const n = capitulos.indexOf(c) + 1;
  return `${String(n).padStart(2, '0')} / ${String(capitulos.length).padStart(2, '0')}`;
}

/**
 * Segundo (dentro del capítulo) en que se dice la primera frase que contiene `texto`.
 * Sin narración sincronizada usa `respaldo`, para que la plantilla funcione sin voz.
 */
export function cue(c: Capitulo, texto: string, respaldo: number): number {
  const needle = texto.toLowerCase();
  const found = c.cues.find(x => x.texto.toLowerCase().includes(needle));
  if (found) return found.inicio;
  if (c.cues.length) throw new Error(`Ninguna frase de ${c.id} contiene "${texto}"`);
  return respaldo;
}

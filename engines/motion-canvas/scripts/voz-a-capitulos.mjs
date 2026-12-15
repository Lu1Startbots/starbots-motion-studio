// Copyright (c) 2026 Starbots (Luis Rendón)
// SPDX-License-Identifier: MIT
/**
 * Lleva la narración medida a los capítulos. Lee voice/timeline.json (salida de
 * skills/starbots-motion/engine/voice/narrar.py con --out engines/motion-canvas/voice)
 * y reescribe en src/film/capitulos.json la duración y los cues de cada capítulo.
 *
 * Regla: el id de cada segmento del guion = el id del capítulo (C01, C02, …).
 * Los capítulos se tocan sin huecos: C01 empieza en 0 (incluye el silencio inicial) y cada
 * capítulo termina donde empieza la voz del siguiente. Así la suma de capítulos = la voz.
 */
import {readFile, writeFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const capsPath = path.join(root, 'src/film/capitulos.json');
const voz = JSON.parse(await readFile(path.join(root, 'voice/timeline.json'), 'utf8'));
const caps = JSON.parse(await readFile(capsPath, 'utf8'));
const fps = caps.fps;
if (voz.fps !== fps) throw Error(`La voz se midió a ${voz.fps} fps y los capítulos van a ${fps} fps.`);

const segs = caps.capitulos.map(c => {
  const s = voz.segments.find(x => x.id === c.id);
  if (!s) throw Error(`El guion no tiene un segmento con id ${c.id}.`);
  return s;
});
const bordes = segs.map((s, i) => (i === 0 ? 0 : s.start));
bordes.push(voz.duration);
for (let i = 1; i < bordes.length; i++) {
  if (!(bordes[i] > bordes[i - 1])) throw Error('Los segmentos del guion deben ir en el mismo orden que los capítulos.');
}

caps.capitulos = caps.capitulos.map((c, i) => {
  const desde = Math.round(bordes[i] * fps), hasta = Math.round(bordes[i + 1] * fps);
  const inicio = desde / fps;
  const cues = voz.cues.filter(q => q.segment === c.id).map(q => ({
    texto: q.text, inicio: +(q.start - inicio).toFixed(3), fin: +(q.end - inicio).toFixed(3),
  }));
  return {...c, duracion: (hasta - desde) / fps, cues};
});
await writeFile(capsPath, JSON.stringify(caps, null, 2) + '\n', 'utf8');
for (const c of caps.capitulos) console.log(`${c.id}  ${c.duracion.toFixed(2)} s  ${c.cues.length} frases`);
console.log(`Total ${voz.duration.toFixed(2)} s. Ahora: npm run muestras, luego npm run render.`);

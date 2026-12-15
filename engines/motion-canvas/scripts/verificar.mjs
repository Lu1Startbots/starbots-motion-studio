// Copyright (c) 2026 Starbots (Luis Rendón)
// SPDX-License-Identifier: MIT
/**
 * Verifica el MP4 final: resolución, 30 fps, cantidad de frames = suma de capítulos, y si
 * trae audio, que no esté saturado ni casi mudo. Uso: npm run verificar -- [--alto=720]
 */
import {spawnSync} from 'node:child_process';
import {readFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const require = createRequire(import.meta.url);
const ffmpeg = require('@ffmpeg-installer/ffmpeg').path;
const ffprobe = require('ffprobe-static').path;
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const caps = JSON.parse(await readFile(path.join(root, 'src/film/capitulos.json'), 'utf8'));
const arg = n => process.argv.find(a => a.startsWith(`--${n}=`))?.split('=')[1];
const alto = Number(arg('alto') || caps.size[1]);
const ancho = Math.round(caps.size[0] * alto / caps.size[1]);
const file = path.join(root, 'output', `${caps.nombre}_${alto}p.mp4`);
const frames = caps.capitulos.reduce((n, c) => n + Math.round(c.duracion * caps.fps), 0);

const run = (bin, args) => spawnSync(bin, args, {encoding: 'utf8', windowsHide: true, maxBuffer: 64 << 20});
const probe = run(ffprobe, ['-v', 'error', '-count_frames', '-show_entries',
  'stream=codec_type,width,height,avg_frame_rate,nb_read_frames', '-of', 'json', file]);
if (probe.status !== 0) throw Error(`No pude leer ${file}: ${probe.stderr}`);
const streams = JSON.parse(probe.stdout).streams;
const video = streams.find(s => s.codec_type === 'video');
const audio = streams.find(s => s.codec_type === 'audio');
const fallas = [];
if (video.width !== ancho || video.height !== alto) fallas.push(`resolución ${video.width}×${video.height}, esperaba ${ancho}×${alto}`);
if (video.avg_frame_rate !== `${caps.fps}/1`) fallas.push(`fps ${video.avg_frame_rate}`);
if (Number(video.nb_read_frames) !== frames) fallas.push(`${video.nb_read_frames} frames, esperaba ${frames}`);
if (audio) {
  const vol = run(ffmpeg, ['-hide_banner', '-i', file, '-map', '0:a:0', '-af', 'volumedetect', '-f', 'null', '-']).stderr;
  const max = Number(/max_volume: (-?[\d.]+) dB/.exec(vol)?.[1]);
  const mean = Number(/mean_volume: (-?[\d.]+) dB/.exec(vol)?.[1]);
  if (!(max <= 0 && max > -12)) fallas.push(`pico de audio ${max} dB (esperaba entre −12 y 0)`);
  if (!(mean > -35)) fallas.push(`volumen medio ${mean} dB (casi mudo)`);
  console.log(`audio: pico ${max} dB, medio ${mean} dB`);
}
console.log(`video: ${video.width}×${video.height}, ${video.avg_frame_rate}, ${video.nb_read_frames} frames`);
if (fallas.length) { console.error('FALLA:\n- ' + fallas.join('\n- ')); process.exit(1); }
console.log(`OK ${file}`);

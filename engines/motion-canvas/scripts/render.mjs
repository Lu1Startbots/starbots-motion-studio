// Copyright (c) 2026 Starbots (Luis Rendón)
// SPDX-License-Identifier: MIT
/**
 * Render por capítulos con caché.
 *
 *   npm run render                         # todos los capítulos + unión final (1080p)
 *   npm run render -- --alto=720           # vista previa rápida
 *   npm run render -- --capitulo=C02       # solo un capítulo (no une)
 *   npm run muestras                       # solo stills de revisión (inicio, medio, final)
 *
 * Cómo funciona: levanta Vite, abre el proyecto en un navegador sin pantalla (Playwright) y
 * renderiza cada capítulo como su propio MP4 con el exportador de FFmpeg de Motion Canvas.
 * Cada capítulo guarda una clave SHA-256 de su escena + archivos compartidos + ajustes; si
 * nada cambió, se reutiliza. Al final une los capítulos y, si existe voice/narracion.wav,
 * mezcla la voz normalizada a −14 LUFS.
 *
 * Navegador: Chromium de Playwright (`npx playwright install chromium`). En Windows usa Edge
 * por defecto; cámbialo con la variable MC_NAVEGADOR (msedge, chrome o chromium).
 */
import {spawn, spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {existsSync} from 'node:fs';
import {mkdir, readFile, rename, writeFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {chromium} from 'playwright';

const require = createRequire(import.meta.url);
const ffmpeg = require('@ffmpeg-installer/ffmpeg').path;
const ffprobe = require('ffprobe-static').path;
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const output = path.join(root, 'output');
const caps = JSON.parse(await readFile(path.join(root, 'src/film/capitulos.json'), 'utf8'));

const args = process.argv.slice(2);
const arg = n => args.find(a => a.startsWith(`--${n}=`))?.split('=')[1];
const muestras = args.includes('--muestras');
const fps = caps.fps;
const alto = Number(arg('alto') || caps.size[1]);
const ancho = Math.round(caps.size[0] * alto / caps.size[1]);
const elegido = arg('capitulo');
const lista = caps.capitulos.filter(c => !elegido || c.id === elegido);
if (!lista.length) throw Error(`No existe el capítulo ${elegido}`);
const carpeta = path.join(output, 'capitulos', String(alto));
const qa = path.join(output, 'qa', String(alto));
await mkdir(carpeta, {recursive: true});
await mkdir(qa, {recursive: true});

const COMPARTIDOS = ['src/film/ui.ts', 'src/film/capitulos.ts', 'src/theme.ts', 'src/styles.css', 'package.json'];
async function clave(c) {
  const hash = createHash('sha256').update(JSON.stringify({c, ancho, alto, fps}));
  for (const f of [`src/scenes/${c.escena}.tsx`, ...COMPARTIDOS]) hash.update(await readFile(path.join(root, f)));
  return hash.digest('hex');
}
const framesDe = c => Math.round(c.duracion * fps);
function probe(file) {
  const p = spawnSync(ffprobe, ['-v', 'error', '-select_streams', 'v:0', '-show_entries',
    'stream=width,height,nb_frames,avg_frame_rate', '-of', 'json', file], {windowsHide: true, encoding: 'utf8'});
  if (p.status !== 0) throw Error(p.stderr);
  return JSON.parse(p.stdout).streams[0];
}
function valido(file, c) {
  if (!existsSync(file)) return false;
  const p = probe(file);
  return p.width === ancho && p.height === alto && Number(p.nb_frames) === framesDe(c) && p.avg_frame_rate === `${fps}/1`;
}

const logs = [];
const server = spawn(process.execPath, [path.join(root, 'node_modules/vite/bin/vite.js'), '--host', '127.0.0.1'],
  {cwd: root, windowsHide: true, stdio: ['ignore', 'pipe', 'pipe']});
server.stdout.on('data', d => logs.push(d.toString()));
server.stderr.on('data', d => logs.push(d.toString()));

let browser;
try {
  for (let i = 0; ; i++) {
    try { if ((await fetch('http://127.0.0.1:9000/')).ok) break; } catch {}
    if (server.exitCode !== null) throw Error('Vite se cerró:\n' + logs.join(''));
    if (i > 120) throw Error('Vite no arrancó en 60 s.');
    await new Promise(r => setTimeout(r, 500));
  }
  const canal = process.env.MC_NAVEGADOR || (process.platform === 'win32' ? 'msedge' : undefined);
  browser = await chromium.launch({headless: true, ...(canal && canal !== 'chromium' ? {channel: canal} : {}),
    args: ['--font-render-hinting=none']});
  const page = await browser.newPage({viewport: {width: 1600, height: 1000}});
  page.on('pageerror', e => logs.push('Navegador: ' + e.stack));
  page.on('console', m => { if (m.type() === 'error') logs.push(m.text()); });
  await page.goto('http://127.0.0.1:9000/', {waitUntil: 'networkidle', timeout: 120000});
  await page.exposeFunction('progreso', (id, f, total) => console.log(`${alto}p ${id}: ${f}/${total}`));
  await page.exposeFunction('guardarMuestra', async (id, tag, data) => {
    await writeFile(path.join(qa, `${id}_${tag}.png`), Buffer.from(data.split(',')[1], 'base64'));
  });
  await page.evaluate(async () => {
    const {default: project} = await import('/src/project.ts?project');
    const {Renderer, Vector2} = await import('/src/render-bridge.ts');
    const {cacheCanvasPng} = await import('/scripts/frame-cache.mjs');
    await document.fonts.ready;
    await Promise.all([400, 600, 800].map(w => document.fonts.load(`${w} 40px Sora`)));
    if (!document.fonts.check('800 40px Sora')) throw Error('Sora no cargó: revisa src/styles.css');
    window.estudio = {project, Renderer, Vector2, cacheCanvasPng};
  });

  for (const [indice, c] of caps.capitulos.entries()) {
    if (!lista.includes(c)) continue;
    const destino = path.join(carpeta, `${c.id}.mp4`);
    const meta = destino + '.json';
    const key = await clave(c);
    if (!muestras) {
      try {
        const old = JSON.parse(await readFile(meta, 'utf8'));
        if (old.key === key && valido(destino, c)) { console.log(`REUTILIZADO ${alto}p ${c.id}`); continue; }
      } catch {}
    }
    const tiempos = [{t: Math.min(0.8, c.duracion / 4), tag: 'inicio'}, {t: c.duracion / 2, tag: 'medio'},
      {t: Math.max(0, c.duracion - 0.6), tag: 'final'}];
    const nombre = `cap_${alto}_${c.id}`;
    const resultado = await page.evaluate(async ({c, indice, ancho, alto, fps, frames, muestras, tiempos, nombre, fondo}) => {
      const {project, Renderer, Vector2, cacheCanvasPng} = window.estudio;
      const errores = [];
      const off = project.logger.onLogged.subscribe(p => { if (p.level === 'error') errores.push(p.message); });
      const escena = project.scenes.find(s => s.name === c.escena) ?? project.scenes[indice];
      const renderer = new Renderer({...project, name: nombre, scenes: [escena], audio: undefined});
      let fin;
      renderer.onFinished.subscribe(r => { fin = r; });
      renderer.onFrameChanged.subscribe(f => { if (f % 300 === 0) window.progreso(c.id, f, frames); });
      const ajustes = {...project.meta.getFullRenderingSettings(), name: nombre, size: new Vector2(ancho, alto),
        resolutionScale: 1, range: [0, (frames - 1) / fps], fps, colorSpace: 'srgb', background: fondo,
        exporter: {name: '@motion-canvas/ffmpeg', options: {fastStart: true, includeAudio: false}}};
      for (const m of tiempos) {
        await renderer.renderFrame(ajustes, m.t);
        await window.guardarMuestra(c.id, m.tag, renderer.stage.finalBuffer.toDataURL('image/png'));
      }
      let cache;
      if (!muestras && errores.length === 0) {
        cache = cacheCanvasPng(renderer.stage.finalBuffer);
        await renderer.render(ajustes);
        cache.restore();
      }
      if (typeof off === 'function') off();
      return {fin, errores, cache: cache?.stats};
    }, {c, indice, ancho, alto, fps, frames: framesDe(c), muestras, tiempos, nombre, fondo: caps.fondo});

    if (resultado.errores.length || (!muestras && resultado.fin !== 0)) {
      throw Error(`${c.id}: ${JSON.stringify(resultado)}`);
    }
    if (muestras) { console.log(`MUESTRAS ${c.id} → ${qa}`); continue; }
    const renderizado = path.join(output, 'frames', `${nombre}.mp4`);
    if (!valido(renderizado, c)) throw Error(`${c.id}: frames o resolución no coinciden (${renderizado})`);
    await rename(renderizado, destino);
    await writeFile(meta, JSON.stringify({key, frames: framesDe(c), ancho, alto, cache: resultado.cache}, null, 2));
    console.log(`LISTO ${alto}p ${c.id}: ${c.duracion} s (PNG reutilizados: ${resultado.cache?.reutilizados ?? 0})`);
  }

  if (!muestras && !elegido) {
    const concat = path.join(carpeta, 'concat.txt');
    await writeFile(concat, caps.capitulos.map(c =>
      `file '${path.join(carpeta, c.id + '.mp4').replaceAll('\\', '/').replaceAll("'", "'\\''")}'`).join('\n'));
    let t = 0;
    const capitulosMeta = ';FFMETADATA1\n' + caps.capitulos.map(c => {
      const desde = t; t += framesDe(c) / fps;
      return `[CHAPTER]\nTIMEBASE=1/1000\nSTART=${Math.round(desde * 1000)}\nEND=${Math.round(t * 1000)}\ntitle=${c.id} - ${c.titulo}\n`;
    }).join('');
    const ffmeta = path.join(carpeta, 'capitulos.ffmeta');
    await writeFile(ffmeta, capitulosMeta);
    const voz = path.join(root, 'voice', 'narracion.wav');
    const final = path.join(output, `${caps.nombre}_${alto}p.mp4`);
    const ffargs = ['-y', '-hide_banner', '-loglevel', 'warning', '-f', 'concat', '-safe', '0', '-i', concat];
    if (existsSync(voz)) {
      ffargs.push('-i', voz, '-i', ffmeta, '-map', '0:v:0', '-map', '1:a:0', '-map_metadata', '2', '-map_chapters', '2',
        '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-af', 'loudnorm=I=-14:TP=-1:LRA=11',
        '-t', String(t));
    } else {
      ffargs.push('-i', ffmeta, '-map', '0:v:0', '-map_metadata', '1', '-map_chapters', '1', '-c:v', 'copy', '-an');
    }
    ffargs.push('-movflags', '+faststart', final);
    const unido = spawnSync(ffmpeg, ffargs, {windowsHide: true, encoding: 'utf8', maxBuffer: 16 << 20});
    if (unido.status !== 0) throw Error(unido.stderr);
    console.log(`UNIDO: ${final}${existsSync(voz) ? ' (con voz a −14 LUFS)' : ' (sin audio)'}`);
  }
} finally {
  await writeFile(path.join(output, `render-${alto}${muestras ? '-muestras' : ''}.log`), logs.join('\n'));
  await browser?.close();
  server.kill();
}

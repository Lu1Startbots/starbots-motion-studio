#!/usr/bin/env python3
# Copyright (c) 2026 Starbots (Luis Rendón)
# SPDX-License-Identifier: MIT
"""Narración local y gratis con Kokoro-82M (kokoro-onnx): guion → WAV + tiempos + SRT.

Todo corre en tu CPU. No llama a ningún servicio remoto (solo modelos.py descarga los
modelos una vez). Nunca trunca ni acelera una frase: la duración real manda y el video
se ajusta a ella con timeline.json (ver references/audio-sync.md).

Uso:
  python narrar.py guion.json                       # escribe en studio/public/voice/
  python narrar.py guion.json --out mi/carpeta
  python narrar.py guion.json --solo-texto          # revisa el guion sin generar audio

Guion (JSON):
{
  "voice": "ef_dora",          # ef_dora (F), em_alex (M), em_santa (M) en español
  "lang": "es",
  "speed": 0.95,               # 0.8–1.1; más bajo = más pausado
  "fps": 30,
  "lead": 0.5,                 # silencio al inicio (s)
  "gap": 0.24,                 # pausa entre frases (s)
  "tail": 0.6,                 # cola al final (s)
  "pronunciation": {"Starbots": "Stárbots"},   # solo cambia lo que se dice, no el subtítulo
  "segments": [
    {"id": "hook", "text": "Tus ideas merecen moverse."},
    {"id": "reveal", "text": "…", "pauseAfter": 0.6}
  ]
}
"""
from __future__ import annotations

import argparse
import hashlib
import json
import math
import os
import re
import sys
import textwrap
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from modelos import ensure, models_dir  # noqa: E402

SPANISH_VOICES = {'ef_dora', 'em_alex', 'em_santa'}
RATE = 24000
MAX_PHRASE = 120          # caracteres por frase sintetizada (y por cue de subtítulo)
SILENCE = 0.003           # umbral de silencio digital para recortar bordes
PAD = 0.065               # aire que se conserva alrededor de la voz (s)
PEAK = 0.86               # normalización de pico (≈ −1.3 dBFS); la sonoridad final se fija al mezclar


def repo_root() -> Path:
    for parent in HERE.parents:
        if (parent / 'studio' / 'package.json').is_file():
            return parent
    return Path.cwd()


def normalize(text: str) -> str:
    return ' '.join(text.split())


def split_phrases(text: str) -> list[str]:
    """Corta en oraciones, luego en comas o punto y coma, y solo al final por palabras."""
    out: list[str] = []
    for sentence in re.split(r'(?<=[.!?…])\s+', normalize(text)):
        if not sentence:
            continue
        if len(sentence) <= MAX_PHRASE:
            out.append(sentence)
            continue
        pending = ''
        for clause in re.split(r'(?<=[,;:])\s+', sentence):
            candidate = f'{pending} {clause}'.strip()
            if pending and len(candidate) > MAX_PHRASE:
                out.append(pending)
                pending = clause
            else:
                pending = candidate
        if pending:
            out.append(pending)
    capped: list[str] = []
    for phrase in out:
        capped.extend([phrase] if len(phrase) <= MAX_PHRASE else
                      textwrap.wrap(phrase, MAX_PHRASE, break_long_words=False, break_on_hyphens=False))
    if normalize(' '.join(capped)) != normalize(text):
        raise SystemExit('Error interno: el texto cortado no coincide con el original.')
    return capped


def spoken(text: str, table: dict[str, str]) -> str:
    for original, say in table.items():
        text = re.sub(r'\b' + re.escape(original) + r'\b', say, text)
    return text


def stamp(seconds: float, sep: str = ',') -> str:
    ms = round(seconds * 1000)
    return f'{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d}{sep}{ms % 1000:03d}'


def subtitle_lines(text: str) -> list[str]:
    if len(text) <= 42:
        return [text]
    spaces = [m.start() for m in re.finditer(' ', text)]
    if not spaces:
        return [text]
    cut = min(spaces, key=lambda x: abs(x - len(text) / 2))
    return [text[:cut], text[cut + 1:]]


def load_script(path: Path) -> dict:
    data = json.loads(path.read_text(encoding='utf-8'))
    segments = data.get('segments') or []
    if not segments:
        raise SystemExit('El guion no trae "segments".')
    seen = set()
    for seg in segments:
        if not seg.get('id') or not normalize(seg.get('text', '')):
            raise SystemExit(f'Cada segmento necesita "id" y "text": {seg}')
        if seg['id'] in seen:
            raise SystemExit(f'id repetido: {seg["id"]}')
        seen.add(seg['id'])
    voice = data.get('voice', 'ef_dora')
    if data.get('lang', 'es') == 'es' and voice not in SPANISH_VOICES:
        print(f'Aviso: {voice} no es una voz española de Kokoro ({", ".join(sorted(SPANISH_VOICES))}).',
              file=sys.stderr)
    return data


def main() -> None:
    if hasattr(sys.stdout, 'reconfigure'):
        sys.stdout.reconfigure(errors='replace')
    parser = argparse.ArgumentParser(description='Narración local con Kokoro-82M.')
    parser.add_argument('guion', type=Path, help='archivo JSON con los segmentos')
    parser.add_argument('--out', type=Path, default=None, help='carpeta de salida (por defecto studio/public/voice)')
    parser.add_argument('--nombre', default='narracion', help='nombre base de los archivos de salida')
    parser.add_argument('--solo-texto', action='store_true', help='muestra las frases sin generar audio')
    parser.add_argument('--hilos', type=int, default=4, help='hilos de CPU para ONNX Runtime')
    args = parser.parse_args()

    script = load_script(args.guion)
    voice = script.get('voice', 'ef_dora')
    lang = script.get('lang', 'es')
    speed = float(script.get('speed', 0.95))
    fps = int(script.get('fps', 30))
    lead, gap, tail = (float(script.get(k, d)) for k, d in (('lead', 0.5), ('gap', 0.24), ('tail', 0.6)))
    table = script.get('pronunciation', {})

    plan = [(seg, split_phrases(seg['text'])) for seg in script['segments']]
    if args.solo_texto:
        for seg, phrases in plan:
            print(f"[{seg['id']}]")
            for phrase in phrases:
                say = spoken(phrase, table)
                print(f'  · {phrase}' + (f'   (se dice: {say})' if say != phrase else ''))
        return

    try:
        import numpy as np
        import onnxruntime as ort
        import soundfile as sf
        from kokoro_onnx import Kokoro
    except ImportError as error:
        raise SystemExit(f'Falta una dependencia ({error.name}). Instala: '
                         f'python -m pip install -r "{HERE / "requirements.txt"}"') from None

    folder = ensure()
    os.environ.setdefault('OMP_NUM_THREADS', str(args.hilos))
    options = ort.SessionOptions()
    options.intra_op_num_threads = args.hilos
    session = ort.InferenceSession(str(folder / 'kokoro-v1.0.onnx'), sess_options=options,
                                   providers=['CPUExecutionProvider'])
    engine = Kokoro.from_session(session, str(folder / 'voices-v1.0.bin'))
    if voice not in engine.get_voices():
        raise SystemExit(f'La voz {voice} no existe en voices-v1.0.bin.')

    cache = models_dir() / 'cache' / voice
    cache.mkdir(parents=True, exist_ok=True)
    out = args.out or (repo_root() / 'studio' / 'public' / 'voice')
    out.mkdir(parents=True, exist_ok=True)

    clock = lead
    pieces: list[tuple[float, 'np.ndarray']] = []
    segments, cues = [], []
    for seg, phrases in plan:
        seg_start = None
        for phrase in phrases:
            say = spoken(phrase, table)
            key = hashlib.sha256(json.dumps({'t': say, 'v': voice, 'l': lang, 's': speed},
                                            sort_keys=True).encode()).hexdigest()[:16]
            wav = cache / f'{key}.wav'
            if not wav.exists():
                samples, rate = engine.create(say, voice=voice, speed=speed, lang=lang)
                if rate != RATE:
                    raise SystemExit(f'Frecuencia inesperada: {rate}')
                active = np.flatnonzero(np.abs(samples) > SILENCE)
                if not len(active):
                    raise SystemExit(f'La frase salió en silencio: {phrase}')
                pad = int(RATE * PAD)
                samples = samples[max(0, active[0] - pad):min(len(samples), active[-1] + pad)]
                sf.write(wav, samples, RATE, subtype='PCM_16')
            samples, rate = sf.read(wav, dtype='float32')  # mismo resultado en corrida nueva o reanudada
            start = round(clock * RATE) / RATE
            end = start + len(samples) / RATE
            pieces.append((start, samples))
            cues.append({'segment': seg['id'], 'text': phrase, 'start': start, 'end': end})
            seg_start = start if seg_start is None else seg_start
            clock = end + gap
            print(f"{seg['id']:>12} {end - start:6.2f}s  {phrase}", flush=True)
        seg_end = cues[-1]['end']
        segments.append({
            'id': seg['id'], 'text': normalize(seg['text']),
            'start': seg_start, 'end': seg_end, 'duration': seg_end - seg_start,
            'startFrame': math.floor(seg_start * fps), 'endFrame': math.ceil(seg_end * fps),
        })
        clock += float(seg.get('pauseAfter', 0))

    duration = math.ceil((cues[-1]['end'] + tail) * fps) / fps
    track = np.zeros(round(duration * RATE), dtype=np.float32)
    for start, samples in pieces:
        offset = round(start * RATE)
        track[offset:offset + len(samples)] = samples[:len(track) - offset]
    peak = float(np.max(np.abs(track)))
    if peak:
        track *= PEAK / peak

    wav_path = out / f'{args.nombre}.wav'
    sf.write(wav_path, track, RATE, subtype='PCM_16')
    timeline = {
        'engine': 'kokoro-onnx', 'model': 'Kokoro-82M v1.0', 'voice': voice, 'lang': lang,
        'speed': speed, 'sampleRate': RATE, 'fps': fps,
        'audio': f'voice/{args.nombre}.wav',
        'duration': duration, 'durationInFrames': round(duration * fps),
        'segments': segments,
        'cues': [{**c, 'startFrame': math.floor(c['start'] * fps), 'endFrame': math.ceil(c['end'] * fps)}
                 for c in cues],
    }
    (out / 'timeline.json').write_text(json.dumps(timeline, ensure_ascii=False, indent=2) + '\n',
                                       encoding='utf-8')
    srt = [f"{i}\n{stamp(c['start'])} --> {stamp(c['end'])}\n" + '\n'.join(subtitle_lines(c['text'])) + '\n'
           for i, c in enumerate(cues, 1)]
    (out / f'{args.nombre}.srt').write_text('\n'.join(srt), encoding='utf-8')
    print(f'\nListo: {wav_path} · {duration:.2f} s · {timeline["durationInFrames"]} frames a {fps} fps')
    print(f'Tiempos: {out / "timeline.json"} · Subtítulos: {out / (args.nombre + ".srt")}')


if __name__ == '__main__':
    main()

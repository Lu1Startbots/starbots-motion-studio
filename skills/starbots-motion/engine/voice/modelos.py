#!/usr/bin/env python3
# Copyright (c) 2026 Starbots (Luis Rendón)
# SPDX-License-Identifier: MIT
"""Descarga bajo demanda los modelos de Kokoro-82M (ONNX) para narrar en local.

Los modelos NUNCA entran al repo: se guardan en la caché del usuario.
  Windows: %LOCALAPPDATA%\\starbots-motion\\kokoro
  macOS / Linux: ~/.cache/starbots-motion/kokoro
  (o la carpeta de la variable STARBOTS_MOTION_MODELS)

Uso:
  python modelos.py            # descarga lo que falte y verifica SHA-256
  python modelos.py --check    # solo verifica; sale con código 1 si falta algo
  python modelos.py --donde    # imprime la carpeta de modelos

Fuente: publicación "model-files-v1.1" de thewh1teagle/kokoro-onnx (MIT). Pesos del
modelo Kokoro-82M de hexgrad, licencia Apache-2.0. Ver third_party/licenses/.
"""
from __future__ import annotations

import argparse
import hashlib
import os
import shutil
import subprocess
import sys
import urllib.request
from pathlib import Path

RELEASE = 'https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.1'
MODELS = {
    'kokoro-v1.0.onnx': {
        'url': f'{RELEASE}/kokoro-v1.0.onnx',
        'bytes': 325_505_369,
        'sha256': 'beb0d1848dee9a49da392cc3df26958d46cfa35d321edf434f52949153f0df3a',
    },
    'voices-v1.0.bin': {
        'url': f'{RELEASE}/voices-v1.0.bin',
        'bytes': 28_214_398,
        'sha256': 'bca610b8308e8d99f32e6fe4197e7ec01679264efed0cac9140fe9c29f1fbf7d',
    },
}


def models_dir() -> Path:
    custom = os.environ.get('STARBOTS_MOTION_MODELS', '').strip()
    if custom:
        return Path(custom).expanduser()
    if os.name == 'nt' and os.environ.get('LOCALAPPDATA'):
        return Path(os.environ['LOCALAPPDATA']) / 'starbots-motion' / 'kokoro'
    return Path.home() / '.cache' / 'starbots-motion' / 'kokoro'


def sha256(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open('rb') as handle:
        for block in iter(lambda: handle.read(1 << 20), b''):
            digest.update(block)
    return digest.hexdigest()


def is_valid(path: Path, spec: dict) -> bool:
    return path.is_file() and path.stat().st_size == spec['bytes'] and sha256(path) == spec['sha256']


def fetch(url: str, target: Path) -> None:
    """urllib primero; si falla (proxy o certificados del sistema), curl si existe."""
    part = target.with_suffix(target.suffix + '.part')
    try:
        request = urllib.request.Request(url, headers={'User-Agent': 'starbots-motion-studio'})
        with urllib.request.urlopen(request, timeout=60) as response, part.open('wb') as out:
            shutil.copyfileobj(response, out, length=1 << 20)
    except Exception as error:  # noqa: BLE001 - se reintenta con curl
        curl = shutil.which('curl') or shutil.which('curl.exe')
        if not curl:
            part.unlink(missing_ok=True)
            raise SystemExit(f'No pude descargar {url}: {error}') from None
        print(f'  urllib falló ({error.__class__.__name__}); reintento con curl…', flush=True)
        subprocess.run([curl, '-fL', '--retry', '2', '--connect-timeout', '30', '--silent',
                        '--show-error', '-o', str(part), url], check=True)
    part.replace(target)


def ensure(check_only: bool = False) -> Path:
    folder = models_dir()
    missing = []
    for name, spec in MODELS.items():
        path = folder / name
        if is_valid(path, spec):
            print(f'ok  {name}', flush=True)
            continue
        if check_only:
            missing.append(name)
            continue
        folder.mkdir(parents=True, exist_ok=True)
        print(f'↓   {name} ({spec["bytes"] / 1e6:.0f} MB) → {folder}', flush=True)
        fetch(spec['url'], path)
        if not is_valid(path, spec):
            path.unlink(missing_ok=True)
            raise SystemExit(f'{name}: el tamaño o el SHA-256 no coinciden; descarga descartada.')
        print(f'ok  {name} (SHA-256 verificado)', flush=True)
    if missing:
        print('Faltan: ' + ', '.join(missing) + '. Corre: python modelos.py', file=sys.stderr)
        raise SystemExit(1)
    return folder


def main() -> None:
    if hasattr(sys.stdout, 'reconfigure'):
        sys.stdout.reconfigure(errors='replace')
    parser = argparse.ArgumentParser(description='Modelos locales de Kokoro-82M para narrar.')
    parser.add_argument('--check', action='store_true', help='solo verifica, no descarga')
    parser.add_argument('--donde', action='store_true', help='imprime la carpeta de modelos')
    args = parser.parse_args()
    if args.donde:
        print(models_dir())
        return
    ensure(check_only=args.check)


if __name__ == '__main__':
    main()

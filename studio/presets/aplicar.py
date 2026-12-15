#!/usr/bin/env python3
# Copyright (c) 2026 Starbots (Luis Rendón)
# SPDX-License-Identifier: MIT
"""Aplica un preset de estilo al estudio de Remotion.

Uso (desde la carpeta studio/):
    python presets/aplicar.py --lista
    python presets/aplicar.py papel-recortado --dry-run
    python presets/aplicar.py papel-recortado

Qué hace:
  * Copia colors, fonts, radius, style y preset del preset a brand.json.
    Conserva name, tagline, logo y watermark (son de tu marca, no del estilo).
  * Cambia en src/brand/brand.ts los dos imports de @remotion/google-fonts y los
    pesos que se cargan, para que la fuente real coincida con brand.json.
No instala nada ni renderiza. Con --dry-run solo muestra lo que cambiaría.
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

STUDIO = Path(__file__).resolve().parents[1]
PRESETS = STUDIO / 'presets'
BRAND_JSON = STUDIO / 'brand.json'
BRAND_TS = STUDIO / 'src' / 'brand' / 'brand.ts'
STYLE_KEYS = ('colors', 'fonts', 'radius', 'style')
REQUIRED_COLORS = ('background', 'surface', 'text', 'muted', 'accent', 'accent2')


def load_preset(preset_id: str) -> dict:
    path = PRESETS / f'{preset_id}.json'
    if not path.is_file():
        available = ', '.join(sorted(p.stem for p in PRESETS.glob('*.json')))
        sys.exit(f'No existe el preset "{preset_id}". Disponibles: {available}')
    data = json.loads(path.read_text(encoding='utf-8'))
    missing = [k for k in REQUIRED_COLORS if k not in data.get('colors', {})]
    if missing:
        sys.exit(f'El preset {preset_id} no trae los colores: {", ".join(missing)}')
    return data


def rewrite_font(ts: str, alias: str, var: str, spec: dict) -> str:
    module, weights = spec['module'], spec['weights']
    if not re.fullmatch(r'[A-Za-z0-9]+', module):
        sys.exit(f'Nombre de módulo inválido: {module}')
    import_re = re.compile(
        r'import \{ loadFont as ' + alias + r' \} from "@remotion/google-fonts/[A-Za-z0-9]+";')
    load_re = re.compile(r'const ' + var + r' = ' + alias + r'\("normal", \{ weights: \[[^\]]*\]')
    if not import_re.search(ts) or not load_re.search(ts):
        sys.exit(f'No encontré el import o la llamada de {alias} en brand.ts; edítalo a mano.')
    ts = import_re.sub(
        f'import {{ loadFont as {alias} }} from "@remotion/google-fonts/{module}";', ts, count=1)
    weights_txt = ', '.join(f'"{w}"' for w in weights)
    return load_re.sub(f'const {var} = {alias}("normal", {{ weights: [{weights_txt}]', ts, count=1)


def main() -> None:
    parser = argparse.ArgumentParser(description='Aplica un preset de studio/presets/ a la marca.')
    parser.add_argument('preset', nargs='?', help='id del preset (nombre del archivo sin .json)')
    parser.add_argument('--lista', action='store_true', help='lista los presets disponibles')
    parser.add_argument('--dry-run', action='store_true', help='muestra los cambios sin escribir')
    args = parser.parse_args()
    if hasattr(sys.stdout, 'reconfigure'):
        sys.stdout.reconfigure(errors='replace')  # consolas Windows sin UTF-8

    if args.lista or not args.preset:
        for path in sorted(PRESETS.glob('*.json')):
            data = json.loads(path.read_text(encoding='utf-8'))
            print(f"{path.stem:22} {data.get('name', '')} — {data.get('whenToUse', '')}")
        return

    preset = load_preset(args.preset)
    brand = json.loads(BRAND_JSON.read_text(encoding='utf-8'))
    for key in STYLE_KEYS:
        brand[key] = preset[key]
    brand['preset'] = preset['id']

    ts = BRAND_TS.read_text(encoding='utf-8')
    imports = preset['fontImports']
    ts = rewrite_font(ts, 'loadDisplay', 'display', imports['display'])
    ts = rewrite_font(ts, 'loadBody', 'body', imports['body'])

    if args.dry_run:
        print('brand.json quedaría así:\n' + json.dumps(brand, ensure_ascii=False, indent=2))
        print('\nbrand.ts usaría:')
        for line in ts.splitlines():
            if 'google-fonts' in line or 'weights' in line:
                print('  ' + line)
        return

    BRAND_JSON.write_text(json.dumps(brand, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    BRAND_TS.write_text(ts, encoding='utf-8')
    print(f"Preset '{preset['id']}' aplicado. Tono sugerido: {preset.get('tone', 'default')}.")
    print('Reglas de movimiento del preset:')
    for rule in preset.get('motion', {}).get('rules', []):
        print(f'  - {rule}')


if __name__ == '__main__':
    main()

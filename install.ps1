# Copyright (c) 2026 Starbots (Luis Rendón)
# SPDX-License-Identifier: MIT
# Starbots Motion Studio — instalador para Windows (PowerShell 5.1 o 7). Todo corre local.
# Equivalente de install.sh (macOS/Linux), que es obra de Enrique Rocha (@soyenriquerocha).
#   .\install.ps1              instala el estudio y el agente
#   .\install.ps1 -SinSkills   solo dependencias y estudio de Remotion
#   .\install.ps1 -Voz         además prepara la narración local (Kokoro, ~354 MB de modelos)
# Si PowerShell bloquea el script:  powershell -ExecutionPolicy Bypass -File .\install.ps1
param(
  [switch]$SinSkills,
  [switch]$Voz
)
# 'Continue' a propósito: en Windows PowerShell 5.1, redirigir el stderr de un programa nativo con
# 'Stop' lo vuelve un error fatal. Cada paso revisa $LASTEXITCODE.
$ErrorActionPreference = 'Continue'
$RepoDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$StudioDir = Join-Path $RepoDir 'studio'

function Say($m)  { Write-Host "> $m" -ForegroundColor Magenta }
function Ok($m)   { Write-Host "  OK  $m" -ForegroundColor Green }
function Warn($m) { Write-Host "  !   $m" -ForegroundColor Yellow }
function Fail($m) { Write-Host "  X   $m" -ForegroundColor Red }
function Has($n)  { [bool](Get-Command $n -ErrorAction SilentlyContinue) }

Write-Host ""
Write-Host "  Starbots Motion Studio  motion graphics con Claude + Remotion, todo local" -ForegroundColor Magenta
Write-Host ""

# 1. Dependencias del sistema
Say 'Revisando dependencias del sistema'
$missing = @()
if (Has 'node') {
  $major = [int]((node -p 'process.versions.node.split(".")[0]') | Out-String).Trim()
  if ($major -ge 18) { Ok "node $(node -v)" } else { Fail "node $(node -v): se necesita 18 o más"; $missing += 'OpenJS.NodeJS.LTS' }
} else { Fail 'node no encontrado'; $missing += 'OpenJS.NodeJS.LTS' }
if (Has 'ffmpeg') { Ok 'ffmpeg' } else { Fail 'ffmpeg no encontrado'; $missing += 'Gyan.FFmpeg' }
if (Has 'yt-dlp') { Ok 'yt-dlp' } else { Fail 'yt-dlp no encontrado'; $missing += 'yt-dlp.yt-dlp' }
$py = $null
foreach ($cand in @('python', 'py')) { if (Has $cand) { $py = $cand; break } }
if ($py) { Ok "python ($py)" } else { Fail 'python no encontrado'; $missing += 'Python.Python.3.12' }

if ($missing.Count -gt 0) {
  Write-Host ''
  Write-Host '  Instala lo que falta con winget (una línea por paquete) y vuelve a correr este script:'
  foreach ($id in $missing) { Write-Host "    winget install --id $id -e" }
  exit 1
}

# 2. Estudio de Remotion
Say 'Preparando el estudio de animación'
Push-Location $StudioDir
try {
  npm install --no-fund --no-audit --loglevel=error
  if ($LASTEXITCODE -ne 0) { throw 'npm install falló' }
  Ok 'estudio listo'
  npx tsc --noEmit
  if ($LASTEXITCODE -eq 0) { Ok 'TypeScript compila' } else { Warn 'TypeScript reportó errores; revisa la salida de arriba' }
} finally { Pop-Location }

# 3. Agente en Claude Code
if (-not $SinSkills) {
  if (-not (Has 'claude')) {
    Warn "No encontré el CLI 'claude'. Instala Claude Code (https://claude.com/claude-code) y vuelve a correr."
    Warn 'Mientras tanto, el estudio ya funciona: cd studio; npm run studio'
  } else {
    Say 'Instalando el agente Starbots Motion Studio'
    $markets = (claude plugin marketplace list 2>$null | Out-String)
    if ($markets -notmatch 'starbots-motion-studio') { claude plugin marketplace add "$RepoDir" *> $null }
    else { claude plugin marketplace update starbots-motion-studio *> $null }
    $plugins = (claude plugin list 2>$null | Out-String)
    if ($plugins -match 'starbots-motion-studio@starbots-motion-studio') {
      claude plugin update starbots-motion-studio@starbots-motion-studio *> $null
      Ok 'agente al día'
    } else {
      claude plugin install starbots-motion-studio@starbots-motion-studio *> $null
      if ($LASTEXITCODE -eq 0) { Ok 'agente instalado (/motion)' }
      else { Fail "no se pudo instalar el agente. Dentro de Claude Code: /plugin marketplace add $RepoDir" }
    }
  }
}

# 4. Ubicación del estudio: el agente la busca en $env:STARBOTS_MOTION_HOME
[Environment]::SetEnvironmentVariable('STARBOTS_MOTION_HOME', $RepoDir, 'User')
Ok "STARBOTS_MOTION_HOME = $RepoDir (variable de usuario; abre una terminal nueva para verla)"

# 4b. Narración local (opcional)
$VoiceDir = Join-Path $RepoDir 'skills\starbots-motion\engine\voice'
if ($Voz) {
  Say 'Preparando la narración local (Kokoro-82M)'
  & $py -m pip install --user -q -r (Join-Path $VoiceDir 'requirements.txt')
  if ($LASTEXITCODE -eq 0) { & $py (Join-Path $VoiceDir 'modelos.py') }
  if ($LASTEXITCODE -eq 0) { Ok "narración lista: $py `"$VoiceDir\narrar.py`" guion.json" }
  else { Warn 'no se pudo preparar la voz; revisa Python y pip (o usa un entorno virtual) y vuelve a correr con -Voz' }
} else {
  Write-Host '  ·  Opcional: narración local gratis con .\install.ps1 -Voz'
}

Write-Host ''
Write-Host '  Listo.' -ForegroundColor Magenta
Write-Host '  1. Reinicia Claude Code para que cargue los plugins nuevos.'
Write-Host "  2. Abre Claude Code en esta carpeta:   cd `"$RepoDir`"; claude"
Write-Host '  3. Pídele algo:   /motion un reel vertical de 15 s anunciando mi app, estilo lanzamiento-producto'
Write-Host '  4. Vista previa en vivo:   cd studio; npm run studio   ->  http://localhost:3000'
Write-Host ''

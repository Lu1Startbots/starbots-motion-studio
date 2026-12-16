<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark) and (prefers-reduced-motion: reduce)" srcset="assets/hero-dark-en-static.svg">
    <source media="(prefers-color-scheme: light) and (prefers-reduced-motion: reduce)" srcset="assets/hero-light-en-static.svg">
    <source media="(prefers-color-scheme: dark)" srcset="assets/hero-dark-en.svg">
    <source media="(prefers-color-scheme: light)" srcset="assets/hero-light-en.svg">
    <img alt="Starbots Motion Studio: motion graphics with Claude, on your machine" src="assets/hero-dark-en.svg" width="100%">
  </picture>
</p>

<p align="center">
  <a href="#quick-start"><img src="https://img.shields.io/badge/Claude_Code-Agent-7016EF?style=for-the-badge&logo=claude&logoColor=white&labelColor=050307" alt="Claude Code agent"></a>
  <a href="https://www.remotion.dev"><img src="https://img.shields.io/badge/Remotion-4.0-A252FA?style=for-the-badge&labelColor=050307" alt="Remotion 4.0"></a>
  <a href="engines/motion-canvas/"><img src="https://img.shields.io/badge/Motion_Canvas-3.17-7016EF?style=for-the-badge&labelColor=050307" alt="Motion Canvas 3.17"></a>
  <a href="#requirements-and-costs"><img src="https://img.shields.io/badge/Windows_·_macOS_·_Linux-A252FA?style=for-the-badge&labelColor=050307" alt="Windows, macOS and Linux"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-7016EF?style=for-the-badge&labelColor=050307" alt="MIT License"></a>
  <a href="README.es.md"><img src="https://img.shields.io/badge/Español_·_English-A252FA?style=for-the-badge&labelColor=050307" alt="Spanish and English"></a>
</p>

<h3 align="center">Show it a video you like and your logo. Claude hands you the rendered motion graphic.</h3>

**Starbots Motion Studio** is a Claude Code agent that makes motion graphics the way a motion designer would: it studies your references, sets up your brand, writes a storyboard you approve, animates with professional taste and renders mp4s in vertical, landscape, square and 4:5. This edition adds style presets, craft guides, free local Spanish narration, a watermark and a second engine for long explainers. Everything runs on your computer.

> Based on [motion-architect](https://github.com/soyenriquerocha/motion-architect) by Enrique Rocha (@soyenriquerocha), MIT license. This edition is improved and maintained by [Starbots](https://starbots.dev).

<p align="center">
  <a href="#new-in-the-starbots-edition">What's new</a> ·
  <a href="#see-it">See it</a> ·
  <a href="#quick-start">Quick start</a> ·
  <a href="#what-it-does">What it does</a> ·
  <a href="#skills-and-commands">Commands</a> ·
  <a href="#requirements-and-costs">Requirements and costs</a> ·
  <a href="#watermark">Watermark</a> ·
  <a href="#faq">FAQ</a> ·
  <a href="#credits-and-licenses">Credits</a> ·
  <a href="README.es.md">Español</a>
</p>

---

## New in the Starbots edition

| | motion-architect (original) | Starbots Motion Studio |
|---|---|---|
| **Video engine** | Remotion | Remotion, plus an optional **Motion Canvas** engine for multi-minute chaptered explainers |
| **Animation craft** | Motion principles and Emil Kowalski's craft | Same, plus **9 craft guides** in Spanish: direction, camera and cuts, rhythm and beat, effects and charts, render techniques, performance, papercut and technical isometric, plus inspiration |
| **Styles** | Your brand, or one proposed by the design engine | Same, plus **5 ready presets** (`starbots`, `lanzamiento-producto`, `tipografia-cinetica`, `infografia-datos`, `papel-recortado`) applied with one command |
| **Voiceover** | You bring it | **Free local narration** with Kokoro-82M in Spanish: WAV, per-sentence timing and SRT subtitles; the video follows the voice |
| **Watermark** | None | **Yes**, set in `brand.json`, on by default and easy to turn off or swap for your logo |
| **Install** | macOS and Linux (`install.sh`) | Same, plus **Windows** (`install.ps1`) and the `--voz` / `-Voz` option |
| **Commands** | `/motion`, `/motion-render` | Same, plus `/motion-voz` and `/motion-estilo`; `/motion` takes `--preset` and `--voz` |
| **Docs** | Spanish README and a short English summary | Full README in Spanish and English, FAQ, credits with a pinned version for every source, and a [CHANGELOG](CHANGELOG.md) |
| **Unchanged** | | The workflow, components, vision engine, design engine, SFX and the original's authorship notices |

**Status of 1.0.0-starbots.** Everything new was reviewed by hand: JSON files, paths, types and the Python scripts in their dry modes (`--lista`, `--dry-run`, `--solo-texto`). Narration and the Motion Canvas engine come from a real Starbots production, but this cleaned-up version has not yet been rendered end to end. If something fails on your machine, open an issue with the log.

## See it

<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="assets/presets-en-static.svg">
    <img src="assets/presets-en.svg" alt="Five cards with the palette, fonts and id of each preset: Starbots, product launch, kinetic type, data infographic and papercut; a ring moves from card to card while the command shows that preset id" width="100%">
  </picture>
</p>

<p align="center">
  <img src="docs/demo-en.gif" alt="English demo rendered with the bundled Remotion studio (DemoEn composition): hook, Starbots logo reveal, reference cards, the 4 formats counter and the outro" width="80%"><br>
  <sub>The reference demo in English, rendered with the bundled studio (<code>npx remotion render src/index.ts DemoEn-landscape</code>), with the Starbots brand and the watermark in the bottom-right corner. The Spanish original is <code>Demo-landscape</code>.</sub>
</p>

## Quick start

### Windows

Run everything in **PowerShell**: press the Windows key, type `PowerShell`, press Enter.

**1. Install the prerequisites (once).** One command per line; anything you already have is skipped.

```powershell
winget install --id Git.Git -e
```
```powershell
winget install --id OpenJS.NodeJS.LTS -e
```
```powershell
winget install --id Gyan.FFmpeg -e
```
```powershell
winget install --id yt-dlp.yt-dlp -e
```
```powershell
winget install --id Python.Python.3.12 -e
```

Also install [Claude Code](https://claude.com/claude-code). Then **close and reopen PowerShell** so it picks up the new programs.

**2. Get the studio** (in PowerShell, in the folder where you want it):

```powershell
git clone https://github.com/Lu1Startbots/starbots-motion-studio.git
```
```powershell
cd starbots-motion-studio
```

**3. Install it** (in PowerShell, inside the `starbots-motion-studio` folder):

```powershell
.\install.ps1
```

If Windows says it cannot run scripts, use this instead:

```powershell
powershell -ExecutionPolicy Bypass -File .\install.ps1
```

**4. Optional: free Spanish narration.** Downloads ~354 MB of models once into your user folder:

```powershell
.\install.ps1 -Voz
```

**5. Ask for your first video.** Restart Claude Code, open it in the studio folder with `claude` and type:

```
/motion a 15s vertical reel announcing my app, lanzamiento-producto style
```

### macOS and Linux

Run everything in **Terminal** (on macOS: Cmd + Space, type `Terminal`, press Enter).

**1. Get the studio:**

```bash
git clone https://github.com/Lu1Startbots/starbots-motion-studio.git
```
```bash
cd starbots-motion-studio
```

**2. Install it.** It checks Node, ffmpeg, yt-dlp and Python; on macOS it offers to install anything missing with Homebrew. `--yes` skips every prompt.

```bash
./install.sh
```

**3. Optional: free Spanish narration:**

```bash
./install.sh --voz
```

**4. Ask for your first video.** Restart Claude Code, open it in the folder with `claude` and type `/motion …` as on Windows.

### Live preview

In the terminal, inside the studio folder:

```bash
cd studio
```
```bash
npm run studio
```

Open http://localhost:3000. You see every composition in every format, can scrub the timeline, and Claude's edits show up instantly.

## What it does

```mermaid
flowchart LR
  A[Your idea + references] --> B{/motion}
  B --> C[Reference<br/>analysis]
  B --> D[Brand or preset]
  C --> E[Storyboard]
  D --> E
  E -->|you approve| V[Local voice<br/>optional]
  E -->|you approve| F[Animation]
  V --> F
  F --> G[Quality<br/>review]
  G --> H[Live preview]
  H --> I[mp4 in 9:16 · 16:9 · 1:1 · 4:5<br/>with watermark]
```

### Watches your references
Give it a video (link or file) or an image and it picks up rhythm, cuts, palette and motion style. With several videos it dispatches one subagent per video in parallel. It uses captions when they exist and, for videos without them, can transcribe if you give it a key (see [Costs](#costs)).

### Designs with your brand or a preset
Colors, fonts and style live in `studio/brand.json`: yours, or proposed by the design engine. No brand? Apply a preset:

| Preset | For | Fonts |
|---|---|---|
| `starbots` | Tech pieces with a dark, premium look and violet glow | Sora + Geist |
| `lanzamiento-producto` | Launching an app, a new feature or a SaaS; 15 to 30 s trailers | Inter Tight + Geist |
| `tipografia-cinetica` | Punchy lines, quotes, reels with music or voiceover | Archivo + Geist |
| `infografia-datos` | Reports, results, metrics and explanations with numbers | Space Grotesk + Geist |
| `papel-recortado` | Explaining a process or a story with handmade warmth | Fraunces + Geist |

```bash
cd studio
python presets/aplicar.py --lista
python presets/aplicar.py infografia-datos --dry-run   # shows what changes without writing
python presets/aplicar.py infografia-datos
```

The script changes colors, fonts and style, and keeps your name, logo and watermark.

### Writes the storyboard with craft
Hook, build-up and payoff, with exact timing at 30 fps. You approve it before anything gets animated. To decide, the agent reads craft guides in `skills/starbots-motion/references/oficio/`, one per moment: direction and choreography, camera and cuts, rhythm and beat, effects and charts, rendering, performance, papercut and technical isometric. It only loads the one it needs.

### Animates with taste
Easing, timing and springs that feel professional, not "AI-made". Entrances use ease-out and never scale from 0, exits are faster, and text stays on screen long enough to read. Before showing you anything, it pulls stills of key moments and reviews them.

### Narrates in Spanish, free and local
Kokoro-82M reads your script with Spanish voices (`ef_dora`, `em_alex`, `em_santa`). It produces:
- `narracion.wav` at 24 kHz,
- `timeline.json` with each sentence's start and end in seconds and frames,
- `narracion.srt` for subtitles.

```bash
python skills/starbots-motion/engine/voice/narrar.py my-script.json --solo-texto   # check the split
python skills/starbots-motion/engine/voice/narrar.py my-script.json                # generate audio
```

The voice leads: no sentence is ever cut or sped up (only edge silences are trimmed); the video adapts with `segmentFrames` and `cueFrame` from `studio/src/lib/voice.ts`. Sentences are cached, so changing one doesn't regenerate the rest. Sample script: [`engine/voice/ejemplo.json`](skills/starbots-motion/engine/voice/ejemplo.json).

### Signs your videos
Every render carries a small watermark in the corner, inside the safe area. One field turns it off or swaps it. Details in [Watermark](#watermark).

### Long explainers with Motion Canvas
For trainings, courses or 3 to 15 minute explainers, `engines/motion-canvas/` ships a chaptered template: each chapter renders on its own and is cached, gets joined with the voice at −14 LUFS and is checked with ffprobe. For reels and short pieces, stay on Remotion. Full guide in [`engines/motion-canvas/README.md`](engines/motion-canvas/README.md) (Spanish).

### Renders four formats

| Format | Size | For |
|---|---|---|
| **Vertical** 9:16 | 1080×1920 | Reels, TikTok, Shorts, Stories |
| **Landscape** 16:9 | 1920×1080 | YouTube, web, decks |
| **Square** 1:1 | 1080×1080 | Feed, LinkedIn |
| **Portrait** 4:5 | 1080×1350 | Instagram feed |

Everything is designed in units relative to the short side, so one animation adapts to all four. Reels and TikTok safe zones are already respected.

### Adds sound
A bundled SFX library (clicks, impacts, whooshes and keys, all CC0), synced to the animation. Music is yours to provide, with a clear license.

## Skills and commands

| Name | What it does | Example request |
|---|---|---|
| `/motion` | Full flow: intake, references, brand, storyboard, animation, review, preview and render | `/motion animate my logo (~/Desktop/logo.svg), 5s, 16:9 and 9:16` |
| `/motion-render` | Renders an existing composition in one or all formats, with a poster | `/motion-render MyVideo all` |
| `/motion-voz` | Generates a local voiceover with WAV, timing and SRT | `/motion-voz "Pasamos de 0 a 10,000 usuarios en 30 días." --voz em_alex` |
| `/motion-estilo` | Lists or applies a style preset | `/motion-estilo papel-recortado` |
| Skill `starbots-motion` | Kicks in on its own when you ask for an animation, even without `/motion` | "Watch this reel and make something with that rhythm in my brand, vertical, 12s" |
| Subagent `reference-analyst` | Analyzes one reference video or image and returns a *motion spec* | Dispatched by the skill, one per video |

More examples:

```
/motion intro for my YouTube channel, editorial style, colors from this image: ./capture.png
```
```
/motion an animated stat: "we went from 0 to 10,000 users in 30 days", 4:5, --preset infografia-datos
```
```
/motion a 3-minute explainer on how our API works, with voiceover, in Motion Canvas
```

The skill and its guides are written in Spanish; you can talk to the agent in English.

## Requirements and costs

### Requirements

| What | For | Notes |
|---|---|---|
| [Claude Code](https://claude.com/claude-code) | The agent | |
| Node.js 18+ | Remotion studio | Motion Canvas needs Node 20+ |
| ffmpeg and yt-dlp | Video analysis, posters, audio muxing | The installer checks them |
| Python 3 | Vision and design engines, presets | Narration needs Python 3.10+ |
| Git | Getting and updating the studio | |
| Disk space | Voice models and the optional engine | ~354 MB for Kokoro (only with `--voz`) and ~600 MB of `node_modules` for Motion Canvas (only if you use it) |

Systems: Windows, macOS and Linux. Remotion renders with the headless browser it installs itself; the Motion Canvas template uses Edge on Windows and Playwright's Chromium on macOS and Linux. The voice runs on CPU, no GPU needed.

### Costs

| Piece | Cost |
|---|---|
| This studio: agent, presets, guides, watermark, templates | **Free** (MIT) |
| Narration with Kokoro-82M | **Free**, runs on your machine (Apache-2.0 model) |
| Motion Canvas | **Free** (MIT) |
| Remotion | Free for individuals, non-profits and companies of up to 3 people. Larger companies need a [company license](https://www.remotion.dev/license) |
| Transcribing videos without captions | **Optional.** Add your Groq or OpenAI key to `~/.config/motion-architect/.env` and pay that provider's rates. Without a key it still analyzes the frames |
| Claude Code | Needs a Claude account with Claude Code access. See plans at [claude.com/pricing](https://claude.com/pricing) |
| Music | You provide it; use music with a clear license |

**How not to overspend:** skip the transcription key if your references have captions or you only care about motion; use Kokoro instead of a paid voice service; render locally, never in the cloud.

## Watermark

By default, everything this studio renders carries a Starbots watermark: the white symbol, small, at 60 % opacity, in the bottom-right corner inside the safe area. It is not hidden: you control it in `studio/brand.json`.

```json
"watermark": {
  "enabled": true,
  "src": "brand/starbots-symbol-white-160.png",
  "opacity": 0.6,
  "size": 56,
  "position": "bottom-right",
  "margin": 40
}
```

| Field | What it does |
|---|---|
| `enabled` | `false` turns it off in every render |
| `src` | Image inside `studio/public/`. Put your logo there and change the path, e.g. `brand/my-logo.png` |
| `opacity` | From 0 to 1 |
| `size` | Side in pixels on a 1080 canvas; scales per format |
| `position` | `bottom-right`, `bottom-left`, `top-right` or `top-left` |
| `margin` | Distance from the edge, in pixels on 1080 |

In 9:16 it respects the Reels and TikTok UI: it stays out of the top 14 %, the bottom 20 % and the icon column on the right. `Root.tsx` mounts it on top of every composition, so you never add it by hand. You can also just tell the agent: *"no watermark"* or *"use my logo as the watermark"*.

In the Motion Canvas engine it lives in `engines/motion-canvas/src/theme.ts` → `marcaDeAgua` (`activa`, `opacidad`, `lado`). To use your logo there, replace `src/assets/starbots-symbol-white-160.png`.

## Repo structure

```
starbots-motion-studio/
├─ install.sh · install.ps1        installers (macOS/Linux · Windows)
├─ .claude-plugin/                 Claude Code plugin and marketplace
├─ skills/starbots-motion/         the agent
│  ├─ SKILL.md                     method and a table of what to read when
│  ├─ references/                  intake, storyboard, tones, brand, formats, audio…
│  │  ├─ craft/                    animation craft (Emil Kowalski)
│  │  └─ oficio/                   9 new craft guides from the Starbots edition
│  └─ engine/
│     ├─ vision/                   download, frames, cuts and transcription of references
│     ├─ design/                   styles, palettes and fonts
│     └─ voice/                    local narration with Kokoro (modelos.py, narrar.py)
├─ agents/reference-analyst.md     subagent that analyzes reference videos
├─ commands/                       /motion, /motion-render, /motion-voz, /motion-estilo
├─ studio/                         Remotion project
│  ├─ brand.json                   your brand, logo and watermark
│  ├─ presets/                     5 presets + aplicar.py
│  ├─ src/components/              KineticTitle, LogoReveal, Counter, CardStack, Caption, ImagePan, Watermark…
│  ├─ src/lib/                     motion.ts (curves and springs), useScale.ts, voice.ts
│  ├─ src/compositions/            your videos (Demo included)
│  └─ public/                      brand, references, music, SFX and voice
├─ engines/motion-canvas/          optional engine for long chaptered explainers
├─ assets/                         README hero, presets and Starbots logos
├─ third_party/                    third-party notices and licenses
└─ THIRD_PARTY_NOTICES.md · NOTICE · LICENSE · CHANGELOG.md
```

## FAQ

<details>
<summary><b>Is it free?</b></summary>

The studio is: MIT code, and the voice and Motion Canvas are free and run locally. What may cost money: Claude Code (you need a Claude account), Remotion if your company has more than 3 people, and the optional transcription with Groq or OpenAI. Details in [Costs](#costs).
</details>

<details>
<summary><b>Do I need After Effects or coding skills?</b></summary>

No. Talk to it like a motion designer, approve the storyboard and check the preview. Claude writes the code. If you know React, you can open `studio/src/compositions/` and tweak anything.
</details>

<details>
<summary><b>Does anything get uploaded?</b></summary>

Your videos, images, logos and renders never leave your machine. What does use the internet: downloading references you pass as links (yt-dlp), the voice models once, Google Fonts at render time and, only if you add a key, transcription with Groq or OpenAI.
</details>

<details>
<summary><b>Can I remove the watermark or use my logo?</b></summary>

Yes. In `studio/brand.json` set `"enabled": false` to remove it, or point `"src"` to your logo inside `studio/public/`. See [Watermark](#watermark).
</details>

<details>
<summary><b>Does it work on Windows?</b></summary>

This edition adds `install.ps1` for Windows, and Remotion and Motion Canvas run on Windows. The Windows installer is new in 1.0.0-starbots: if something fails, open an issue with the PowerShell output.
</details>

<details>
<summary><b>Remotion or Motion Canvas?</b></summary>

Remotion (`studio/`) for almost everything: reels, ads, intros, logos and 5 to 60 s pieces in four formats. Motion Canvas (`engines/motion-canvas/`) for multi-minute chaptered explainers where the narration leads and rendering in cached parts pays off.
</details>

<details>
<summary><b>How does the Spanish voice sound? Can I use my own?</b></summary>

Kokoro-82M is a small model that runs on CPU, with three Spanish voices. Listen before animating and, if a name is mispronounced, add it to `pronunciation` in the script. If you prefer your own voice or a voice actor, drop your WAV in `studio/public/` and the audio flow is the same.
</details>

<details>
<summary><b>Can I use the videos for clients or commercially?</b></summary>

This studio's code is MIT. For commercial use check three things: the [Remotion license](https://www.remotion.dev/license) for your company size, the license of the music you add and, when you use a preset or a reference, that the result doesn't copy someone else's work.
</details>

<details>
<summary><b>I already have motion-architect installed. Do they clash?</b></summary>

No. This edition installs as a separate plugin (`starbots-motion-studio`) with its own skill (`starbots-motion`). It looks for the studio in `$STARBOTS_MOTION_HOME` or `~/starbots-motion-studio` and, for compatibility, also in `$MOTION_ARCHITECT_HOME` and `~/motion-architect`. With both enabled, `/motion` may show up twice: disable one with `/plugin`.
</details>

## Credits and licenses

| Source | Author | License | What it brings |
|---|---|---|---|
| **[motion-architect](https://github.com/soyenriquerocha/motion-architect)** | **Enrique Rocha (@soyenriquerocha) · [tododeia.com](https://www.tododeia.com)** | **MIT** | **The base work: the agent, the Remotion studio, the vision and design engines, the commands and the installer** |
| [LottieFiles/motion-design-skill](https://github.com/LottieFiles/motion-design-skill) | LottieFiles | MIT | Direction concepts: pillars, layers, archetypes, four acts |
| [Lob0Garou/opus-visual-motion-engine](https://github.com/Lob0Garou/opus-visual-motion-engine) | Yuri Queiroz Lobo | MIT | Camera, cuts as handoffs, settle-hold, determinism |
| [charlie947/motion-graphics-skills](https://github.com/charlie947/motion-graphics-skills) | Charlie Hills | MIT | Effects catalog and animated charts |
| [dylantarre/animation-principles](https://github.com/dylantarre/animation-principles) | Dylan Tarre | MIT | Disney principles applied to data |
| [iart-ai/motion-design-skills](https://github.com/iart-ai/motion-design-skills) | iart.ai | MIT | Beat-synced editing and tension curve |
| [VisualxIntelligence/motion-tools-and-skills](https://github.com/VisualxIntelligence/motion-tools-and-skills) | Ahmed Albadri | MIT | Render and review techniques |
| [emilkowalski/skills](https://github.com/emilkowalski/skills) | Emil Kowalski | MIT | Animation craft and performance |
| [0xS4N4TG/papercut-explainer](https://github.com/0xS4N4TG/papercut-explainer) | sanat | MIT | Papercut aesthetics (not its kit) |
| [wheresryan22/anatomy](https://github.com/wheresryan22/anatomy) | Ryan | MIT | Isometric drawing principles (not its kit) |
| [kokoro-onnx](https://github.com/thewh1teagle/kokoro-onnx) | thewh1teagle | MIT | Local voice engine |
| [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) | hexgrad | Apache-2.0 | Voice model (downloaded separately) |
| [Motion Canvas](https://github.com/motion-canvas/motion-canvas) | motion-canvas | MIT | Optional engine for long explainers |
| [Remotion](https://www.remotion.dev) | Remotion | [Remotion License](https://www.remotion.dev/license) | Main video engine |
| Components already bundled by the original | Bradley Bonanno, Next Level Builder, Shunit Haviv Hakimi, Kenney, unicae_games | MIT and CC0 | See [`third_party/NOTICES.md`](third_party/NOTICES.md) |

Pinned version, what was taken and where it lives for each source: [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md). Full license texts: [`third_party/licenses/`](third_party/licenses/). The [awesome-opus5-5-videos](https://github.com/yihui-dev/awesome-opus5-5-videos) inspiration gallery is only linked: we don't copy its prompts or videos.

## The Starbots Studio series

Three Claude Code agents, each based on a repo by Enrique Rocha and improved by Starbots:

| Repo | What it does |
|---|---|
| [starbots-video-editor](https://github.com/Lu1Startbots/starbots-video-editor) | Reel editor that learns your style and edits with it |
| **starbots-motion-studio** (this one) | Branded motion graphics, fully local |
| [starbots-creative-studio](https://github.com/Lu1Startbots/starbots-creative-studio) | Art director with AI image, video and avatars, including a 100 % open-source local route |

## License

**MIT.** See [LICENSE](LICENSE): it keeps Enrique Rocha's (@soyenriquerocha) copyright and adds Starbots' (Luis Rendón). The original [NOTICE](NOTICE) is kept intact. The Starbots logos identify Starbots: use them to give credit, not as your own brand. Remotion has its own license (see [Costs](#costs)).

---

<p align="center">
  <a href="https://starbots.dev">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/brand/starbots-lockup-purple-white-160.png">
      <source media="(prefers-color-scheme: light)" srcset="assets/brand/starbots-lockup-purple-black-160.png">
      <img alt="Starbots" src="assets/brand/starbots-lockup-purple-white-160.png" height="48">
    </picture>
  </a>
  <br>
  <sub>Made by <a href="https://starbots.dev">Starbots</a> · starbots.dev · based on <a href="https://github.com/soyenriquerocha/motion-architect">motion-architect</a> by <a href="https://github.com/soyenriquerocha">Enrique Rocha</a> · Tododeia</sub>
</p>

<!-- marca-agua:inicio -->

---

<sub>Hecho por **Enrique Rocha (@soyenriquerocha)** · [tododeia.com](https://www.tododeia.com)⁠​‌‌​​‌​‌​‌‌‌​​‌​​​‌​‌‌​‌​​‌‌​​‌​​​‌‌​​‌​​​‌‌​‌​‌​​‌‌​‌‌‌​​‌‌​‌​‌​​‌‌​‌​‌​​‌‌​‌‌‌​​‌‌​‌‌‌⁠</sub>
<!-- marca-agua:fin -->

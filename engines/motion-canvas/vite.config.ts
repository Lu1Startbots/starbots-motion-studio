// Copyright (c) 2026 Starbots (Luis Rendón)
// SPDX-License-Identifier: MIT
import {defineConfig} from 'vite';
import motionCanvas from '@motion-canvas/vite-plugin';
import ffmpeg from '@motion-canvas/ffmpeg';

// Un solo proyecto: src/project.ts. El exportador de FFmpeg escribe en output/frames
// y scripts/render.mjs mueve cada capítulo a output/capitulos/<alto>/.
export default defineConfig({
  plugins: [motionCanvas({project: './src/project.ts', output: './output/frames'}), ffmpeg()],
  server: {host: '127.0.0.1', port: 9000, strictPort: true},
});

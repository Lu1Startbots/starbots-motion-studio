// Copyright (c) 2026 Starbots (Luis Rendón)
// SPDX-License-Identifier: MIT
// Orden de escenas = orden de capitulos.json. Para previsualizar con voz en el editor,
// descomenta las dos líneas de audio (después de generar voice/narracion.wav).
import {makeProject} from '@motion-canvas/core';
import intro from './scenes/intro?scene';
import capitulo from './scenes/capitulo?scene';
import cierre from './scenes/cierre?scene';
import './styles.css';
// import audio from '../voice/narracion.wav';

export default makeProject({
  scenes: [intro, capitulo, cierre],
  // audio,
});

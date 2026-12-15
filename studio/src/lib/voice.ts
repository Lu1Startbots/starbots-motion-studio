// Copyright (c) 2026 Starbots (Luis Rendón)
// SPDX-License-Identifier: MIT
// Edición Starbots: tipos y ayudas para usar el timeline.json que genera
// skills/starbots-motion/engine/voice/narrar.py (narración local con Kokoro-82M).
//
// Uso en una composición:
//   import timeline from "../../public/voice/timeline.json";
//   import { cueFrame, segmentFrames, type VoiceTimeline } from "../lib/voice";
//   const t = timeline as VoiceTimeline;
//   <Audio src={staticFile(t.audio)} />
//   <Sequence from={segmentFrames(t, "reveal").from}> … </Sequence>
//   const aparece = cueFrame(t, "Cuatro formatos") - 6; // la imagen se adelanta ~6 f a la palabra

export type VoiceCue = {
  segment: string;
  text: string;
  start: number;
  end: number;
  startFrame: number;
  endFrame: number;
};

export type VoiceSegment = {
  id: string;
  text: string;
  start: number;
  end: number;
  duration: number;
  startFrame: number;
  endFrame: number;
};

export type VoiceTimeline = {
  engine: string;
  voice: string;
  lang: string;
  fps: number;
  audio: string;
  duration: number;
  durationInFrames: number;
  segments: VoiceSegment[];
  cues: VoiceCue[];
};

/** Inicio y duración (en frames) de un segmento, listo para <Sequence from durationInFrames>. */
export const segmentFrames = (t: VoiceTimeline, id: string) => {
  const s = t.segments.find((seg) => seg.id === id);
  if (!s) throw new Error(`No existe el segmento "${id}" en timeline.json`);
  return { from: s.startFrame, durationInFrames: Math.max(1, s.endFrame - s.startFrame) };
};

/** Frame en el que empieza la primera frase que contiene `texto` (sin distinguir mayúsculas). */
export const cueFrame = (t: VoiceTimeline, texto: string) => {
  const needle = texto.toLowerCase();
  const cue = t.cues.find((c) => c.text.toLowerCase().includes(needle));
  if (!cue) throw new Error(`Ninguna frase contiene "${texto}"`);
  return cue.startFrame;
};

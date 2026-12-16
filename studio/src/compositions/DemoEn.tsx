// Copyright (c) 2026 Starbots (Luis Rendón)
// SPDX-License-Identifier: MIT
// English version of the reference demo (Demo.tsx, by Enrique Rocha), same structure and pieces.
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { AbsoluteFill } from "remotion";
import { Background, Caption, CardStack, Counter, KineticTitle, LogoReveal, SafeArea } from "../components";
import { useScale } from "../lib/useScale";

const T = 12; // transition frames

export const DEMO_EN_DURATION = 75 + 90 + 105 + 75 + 90 - 4 * T;

const Hook: React.FC = () => {
  const { isVertical } = useScale();
  return (
    <SafeArea>
      <Caption text="Motion graphics · with Claude" delay={0} />
      <div style={{ height: 40 }} />
      <KineticTitle text="Your ideas deserve to move." highlight={["move"]} size={isVertical ? 124 : 140} delay={6} />
    </SafeArea>
  );
};

const Reveal: React.FC = () => (
  <SafeArea>
    <LogoReveal delay={4} tagline="Brand motion graphics, on your computer." />
  </SafeArea>
);

const Highlights: React.FC = () => {
  const { isLandscape } = useScale();
  return (
    <SafeArea>
      <KineticTitle text="You bring the reference." size={isLandscape ? 88 : 96} delay={0} />
      <div style={{ height: 56 }} />
      <CardStack
        delay={14}
        cards={[
          { icon: "▶", title: "Videos", body: "Claude watches and breaks them down" },
          { icon: "◼", title: "Images", body: "Style, color and composition" },
          { icon: "✦", title: "Your brand", body: "Your own palette and type" },
        ]}
      />
    </SafeArea>
  );
};

const Stat: React.FC = () => (
  <SafeArea>
    <Counter to={4} label="formats: 16:9 · 9:16 · 1:1 · 4:5" duration={30} />
  </SafeArea>
);

const Outro: React.FC = () => {
  const { isVertical } = useScale();
  return (
    <SafeArea>
      <KineticTitle text="One command." size={isVertical ? 120 : 140} delay={0} />
      <KineticTitle text="All local." size={isVertical ? 120 : 140} delay={10} highlight={["local"]} />
      <div style={{ height: 48 }} />
      <Caption text="./install.sh  →  /motion" tone="accent" delay={26} />
    </SafeArea>
  );
};

export const DemoEn: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={75}>
        <Hook />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />
      <TransitionSeries.Sequence durationInFrames={90}>
        <Reveal />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: T })} />
      <TransitionSeries.Sequence durationInFrames={105}>
        <Highlights />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />
      <TransitionSeries.Sequence durationInFrames={75}>
        <Stat />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />
      <TransitionSeries.Sequence durationInFrames={90}>
        <Outro />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);

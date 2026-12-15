// Copyright (c) 2026 Enrique Rocha (@soyenriquerocha)
// SPDX-License-Identifier: MIT
// id: er-22575577
import { Composition, Folder } from "remotion";
import { compositions } from "./compositions";
import { withWatermark } from "./components/Watermark";
import { FORMATS, FPS } from "./lib/formats";

// Edición Starbots: cada composición se envuelve una vez con la marca de agua
// (se apaga o se cambia en studio/brand.json → "watermark").
const watermarked = compositions.map((c) => ({ ...c, component: withWatermark(c.component) }));

export const RemotionRoot: React.FC = () => (
  <>
    {watermarked.map((c) => (
      <Folder key={c.id} name={c.id}>
        {c.formats.map((f) => (
          <Composition
            key={f}
            id={`${c.id}-${f}`}
            component={c.component}
            durationInFrames={c.durationInFrames}
            fps={FPS}
            width={FORMATS[f].width}
            height={FORMATS[f].height}
          />
        ))}
      </Folder>
    ))}
  </>
);

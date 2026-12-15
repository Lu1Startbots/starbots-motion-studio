// Copyright (c) 2026 Starbots (Luis Rendón)
// SPDX-License-Identifier: MIT
// Edición Starbots de motion-architect (@soyenriquerocha).
import { AbsoluteFill, Img, staticFile } from "remotion";
import { brand } from "../brand/brand";
import { useScale } from "../lib/useScale";

// Marca de agua de los renders. Se configura en studio/brand.json → "watermark":
//   enabled  true/false            apágala con false
//   src      ruta dentro de public/ (por defecto el símbolo blanco de Starbots)
//   opacity  0–1 (0.6 por defecto)
//   size     lado en px sobre un lienzo de 1080 (se escala con useScale)
//   position "bottom-right" | "bottom-left" | "top-right" | "top-left"
//   margin   separación del borde de la zona segura, en px de 1080
// Root.tsx la monta encima de TODAS las composiciones; no hace falta agregarla a mano.

type Corner = "bottom-right" | "bottom-left" | "top-right" | "top-left";
const CORNERS: Corner[] = ["bottom-right", "bottom-left", "top-right", "top-left"];

type WatermarkConfig = {
  enabled?: boolean;
  src?: string;
  opacity?: number;
  size?: number;
  position?: string;
  margin?: number;
};

const config: WatermarkConfig = (brand as { watermark?: WatermarkConfig }).watermark ?? {};

export const Watermark: React.FC = () => {
  const { u, height, isVertical } = useScale();
  if (config.enabled === false || !config.src) return null;

  const corner: Corner = CORNERS.includes(config.position as Corner)
    ? (config.position as Corner)
    : "bottom-right";
  const size = (config.size ?? 56) * u;
  const margin = (config.margin ?? 40) * u;
  const opacity = Math.min(1, Math.max(0, config.opacity ?? 0.6));

  // En 9:16 respeta la UI de Reels/TikTok: 14 % arriba, 20 % abajo y la
  // columna de íconos de la derecha (~120 px). En los demás formatos basta el margen.
  const top = isVertical ? height * 0.14 + margin : margin;
  const bottom = isVertical ? height * 0.2 + margin : margin;
  const side = margin;
  const rightUi = isVertical ? 120 * u : 0;

  const style: React.CSSProperties = {
    position: "absolute",
    width: size,
    height: size,
    objectFit: "contain",
    opacity,
  };
  if (corner.startsWith("top")) style.top = top;
  else style.bottom = bottom;
  if (corner.endsWith("right")) style.right = side + rightUi;
  else style.left = side;

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <Img src={staticFile(config.src)} style={style} />
    </AbsoluteFill>
  );
};

// Envuelve cualquier composición con la marca de agua encima.
// Root.tsx lo aplica a todas las entradas de compositions/index.ts.
export function withWatermark<P extends object>(Component: React.ComponentType<P>): React.FC<P> {
  const Wrapped: React.FC<P> = (props) => (
    <AbsoluteFill>
      <Component {...props} />
      <Watermark />
    </AbsoluteFill>
  );
  Wrapped.displayName = `withWatermark(${Component.displayName ?? Component.name ?? "Composition"})`;
  return Wrapped;
}

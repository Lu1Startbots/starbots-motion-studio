// Copyright (c) 2026 Starbots (Luis Rendón)
// SPDX-License-Identifier: MIT
/**
 * Caché de cuadros: si un frame tiene EXACTAMENTE los mismos píxeles RGBA que el anterior
 * (pantallas quietas, settle-holds), reutiliza el PNG ya codificado en vez de volver a
 * comprimirlo. Motion Canvas sigue dibujando y exportando todos los frames; no se aproxima
 * nada: solo se evita codificar dos veces la misma imagen.
 */
export function cacheCanvasPng(canvas) {
  const original = canvas.toDataURL;
  const context = canvas.getContext('2d');
  const stats = {codificados: 0, reutilizados: 0};
  let previous = null, encoded = null, width = -1, height = -1;
  canvas.toDataURL = function (mime = 'image/png', quality) {
    if (mime !== 'image/png') return original.call(canvas, mime, quality);
    const image = context.getImageData(0, 0, canvas.width, canvas.height);
    const pixels = new Uint32Array(image.data.buffer, image.data.byteOffset, image.data.byteLength / 4);
    let same = previous !== null && previous.length === pixels.length && width === canvas.width && height === canvas.height;
    if (same) for (let i = 0; i < pixels.length; i++) if (pixels[i] !== previous[i]) { same = false; break; }
    if (same) { stats.reutilizados++; return encoded; }
    previous = pixels.slice(); width = canvas.width; height = canvas.height;
    encoded = original.call(canvas, mime, quality); stats.codificados++;
    return encoded;
  };
  return {stats, restore() { canvas.toDataURL = original; }};
}

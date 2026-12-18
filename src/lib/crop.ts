/**
 * Square-viewport photo cropping maths, shared by the live preview and the export.
 *
 * The photo always covers the viewport (zoom 1 = shorter side fills it).
 * `offset` is where the viewport centre sits, in source-image pixels,
 * relative to the image centre.
 */
export interface ImageSize {
  width: number;
  height: number;
}

export interface Offset {
  x: number;
  y: number;
}

export const CENTERED: Offset = { x: 0, y: 0 };

/** Viewport pixels per source pixel. */
export function viewportScale(
  image: ImageSize,
  viewport: number,
  zoom: number,
): number {
  return (viewport / Math.min(image.width, image.height)) * zoom;
}

/** Keeps the photo covering the viewport on every side. */
export function clampOffset(
  image: ImageSize,
  zoom: number,
  offset: Offset,
): Offset {
  const visible = Math.min(image.width, image.height) / zoom;
  const maxX = (image.width - visible) / 2;
  const maxY = (image.height - visible) / 2;
  return {
    x: Math.max(-maxX, Math.min(maxX, offset.x)),
    y: Math.max(-maxY, Math.min(maxY, offset.y)),
  };
}

/** Where to draw the whole photo inside a viewport of `viewport` px. */
export function photoRect(
  image: ImageSize,
  viewport: number,
  zoom: number,
  offset: Offset,
) {
  const scale = viewportScale(image, viewport, zoom);
  return {
    x: viewport / 2 - (image.width / 2 + offset.x) * scale,
    y: viewport / 2 - (image.height / 2 + offset.y) * scale,
    width: image.width * scale,
    height: image.height * scale,
  };
}

/** Source-pixel square under the crop ring (ring = `ringRatio` of the viewport, centred). */
export function ringSourceRect(
  image: ImageSize,
  zoom: number,
  offset: Offset,
  ringRatio: number,
) {
  const size = (ringRatio * Math.min(image.width, image.height)) / zoom;
  return {
    x: image.width / 2 + offset.x - size / 2,
    y: image.height / 2 + offset.y - size / 2,
    size,
  };
}

"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
  type SyntheticEvent,
} from "react";
import { ImageIcon, WarningIcon } from "@/components/icons";
import { Button } from "@/components/ui/Button/Button";
import { RangeSlider } from "@/components/ui/RangeSlider/RangeSlider";
import { CROP } from "@/constants/auth";
import { ONBOARDING_CONTENT } from "@/content/onboarding";
import { uploadAvatar } from "@/lib/api/profile";
import { cx } from "@/lib/cx";
import {
  CENTERED,
  clampOffset,
  photoRect,
  ringSourceRect,
  viewportScale,
  type Offset,
} from "@/lib/crop";
import styles from "./CropPhotoDialog.module.css";

const { cropPhoto: copy } = ONBOARDING_CONTENT;

const ARROW_DIRECTIONS: Record<string, Offset> = {
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
};

interface CropPhotoDialogProps {
  file: File;
  /** Called once the cropped photo is uploaded. */
  onSave: (cropped: File, avatarId: string) => void;
  onCancel: () => void;
}

/** Renders the cropped square to a File (JPEG, CROP.outputSize px). */
function exportCrop(
  image: HTMLImageElement,
  zoom: number,
  offset: Offset,
): Promise<File | null> {
  const canvas = document.createElement("canvas");
  canvas.width = CROP.outputSize;
  canvas.height = CROP.outputSize;
  const context = canvas.getContext("2d");
  if (!context) return Promise.resolve(null);

  const size = { width: image.naturalWidth, height: image.naturalHeight };
  const source = ringSourceRect(size, zoom, offset, CROP.ringRatio);
  context.drawImage(
    image,
    source.x,
    source.y,
    source.size,
    source.size,
    0,
    0,
    CROP.outputSize,
    CROP.outputSize,
  );

  return new Promise((resolve) => {
    canvas.toBlob(
      (blob) =>
        resolve(
          blob && new File([blob], CROP.outputName, { type: CROP.outputType }),
        ),
      CROP.outputType,
      CROP.outputQuality,
    );
  });
}

/**
 * 3f — Crop Photo (After Upload): modal over the profile card.
 * Drag (or arrow keys) to reposition, slider to zoom; the ring shows the saved circle.
 * Save uploads the crop; if that (or decoding the file) fails the card switches to
 * "Crop Photo (Upload Failed)" and Try Again repeats the step that failed.
 */
export function CropPhotoDialog({
  file,
  onSave,
  onCancel,
}: CropPhotoDialogProps) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dragRef = useRef<{ pointerId: number; x: number; y: number } | null>(
    null,
  );

  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [viewport, setViewport] = useState(0);
  const [zoom, setZoom] = useState<number>(CROP.initialZoom);
  const [offset, setOffset] = useState<Offset>(CENTERED);
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);
  /** Bumped by Try Again to re-decode a file that failed to load. */
  const [loadAttempt, setLoadAttempt] = useState(0);
  /** Crop waiting to be re-sent after a failed upload. */
  const failedCropRef = useRef<File | null>(null);

  const imageSize = image && {
    width: image.naturalWidth,
    height: image.naturalHeight,
  };

  // Open as a modal: focus trap, Esc to cancel, ::backdrop scrim.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    return () => dialog?.close();
  }, []);

  // Decode the picked file.
  useEffect(() => {
    const url = URL.createObjectURL(file);
    const element = new Image();
    element.onload = () => setImage(element);
    element.onerror = () => setFailed(true);
    element.src = url;
    return () => URL.revokeObjectURL(url);
  }, [file, loadAttempt]);

  // Track the preview's CSS size so the canvas stays sharp at any width / DPR.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const observer = new ResizeObserver(([entry]) =>
      setViewport(entry.contentRect.width),
    );
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  // Paint the preview.
  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context || !image || !viewport) return;

    const ratio = window.devicePixelRatio || 1;
    canvas.width = Math.round(viewport * ratio);
    canvas.height = Math.round(viewport * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.clearRect(0, 0, viewport, viewport);

    const size = { width: image.naturalWidth, height: image.naturalHeight };
    const rect = photoRect(size, viewport, zoom, offset);
    context.drawImage(image, rect.x, rect.y, rect.width, rect.height);
  }, [image, viewport, zoom, offset]);

  /** Moves the photo by a viewport-pixel delta (photo follows the pointer). */
  function panBy(dx: number, dy: number) {
    if (!imageSize || !viewport) return;
    const scale = viewportScale(imageSize, viewport, zoom);
    setOffset((current) =>
      clampOffset(imageSize, zoom, {
        x: current.x - dx / scale,
        y: current.y - dy / scale,
      }),
    );
  }

  function handleZoom(next: number) {
    setZoom(next);
    if (imageSize)
      setOffset((current) => clampOffset(imageSize, next, current));
  }

  function handlePointerDown(event: PointerEvent<HTMLCanvasElement>) {
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
    };
  }

  function handlePointerMove(event: PointerEvent<HTMLCanvasElement>) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    panBy(event.clientX - drag.x, event.clientY - drag.y);
    dragRef.current = { ...drag, x: event.clientX, y: event.clientY };
  }

  function handlePointerEnd() {
    dragRef.current = null;
  }

  function handleKeyDown(event: KeyboardEvent<HTMLCanvasElement>) {
    const direction = ARROW_DIRECTIONS[event.key];
    if (!direction) return;
    event.preventDefault();
    // Arrow keys move the photo the same way dragging does.
    panBy(
      direction.x * CROP.keyboardPanStep,
      direction.y * CROP.keyboardPanStep,
    );
  }

  function handleDialogCancel(event: SyntheticEvent<HTMLDialogElement>) {
    event.preventDefault();
    onCancel();
  }

  async function upload(cropped: File) {
    setSaving(true);
    try {
      const { avatarId } = await uploadAvatar(cropped);
      onSave(cropped, avatarId);
    } catch {
      failedCropRef.current = cropped;
      setFailed(true);
      setSaving(false);
    }
  }

  async function handleSave() {
    if (!image || saving) return;
    setSaving(true);
    const cropped = await exportCrop(image, zoom, offset);
    if (cropped) {
      await upload(cropped);
    } else {
      setFailed(true);
      setSaving(false);
    }
  }

  function handleRetry() {
    setFailed(false);
    const cropped = failedCropRef.current;
    if (cropped) {
      failedCropRef.current = null;
      void upload(cropped);
      return;
    }
    setImage(null);
    setLoadAttempt((attempt) => attempt + 1);
  }

  const heading = failed ? copy.failed : copy;

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby={titleId}
      onCancel={handleDialogCancel}
    >
      <div className={styles.card}>
        <h2 id={titleId} className={styles.title}>
          {heading.title}
        </h2>
        <p className={styles.hint}>{heading.hint}</p>

        <div className={cx(styles.preview, failed && styles.previewFailed)}>
          {failed && (
            <div className={styles.status} role="alert">
              <span className={styles.statusIcon}>
                <WarningIcon />
              </span>
              {copy.failed.status}
            </div>
          )}
          {/* Kept mounted (hidden) while failed so its size observer survives a retry. */}
          <canvas
            hidden={failed}
            ref={canvasRef}
            className={styles.canvas}
            tabIndex={0}
            role="img"
            aria-label={copy.previewLabel}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            onKeyDown={handleKeyDown}
          />
          {!failed && <span className={styles.ring} aria-hidden="true" />}
        </div>

        {!failed && (
          <RangeSlider
            aria-label={copy.zoomLabel}
            min={CROP.minZoom}
            max={CROP.maxZoom}
            step={CROP.zoomStep}
            value={zoom}
            onChange={(event) => handleZoom(Number(event.target.value))}
            startAdornment={<ImageIcon />}
            endAdornment={<ImageIcon />}
          />
        )}

        <div className={styles.actions}>
          <Button variant="ghost" onClick={onCancel}>
            {copy.cancelLabel}
          </Button>
          {failed ? (
            <Button
              variant="primary"
              size="lg"
              typeface="base"
              onClick={handleRetry}
              autoFocus
            >
              {copy.failed.retryLabel}
            </Button>
          ) : (
            <Button
              variant="primary"
              size="lg"
              typeface="base"
              onClick={handleSave}
              disabled={!image || saving}
            >
              {copy.saveLabel}
            </Button>
          )}
        </div>
      </div>
    </dialog>
  );
}

"use client";

export interface ImageQualityCheckResult {
  ok: boolean;
  reason?: "too_dark" | "too_blurry" | "invalid_file";
  compressedFile?: File;
}

/**
 * Checks brightness and basic edge sharpness locally in the browser BEFORE
 * making any Sarvam API call. Also compresses the image to JPEG (max 1280px).
 */
export async function checkAndCompressBillPhoto(
  file: File
): Promise<ImageQualityCheckResult> {
  if (!["image/jpeg", "image/png"].includes(file.type)) {
    return { ok: false, reason: "invalid_file" };
  }

  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    return { ok: false, reason: "invalid_file" };
  }

  const maxSide = 1280;
  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
  const targetWidth = Math.max(1, Math.round(bitmap.width * scale));
  const targetHeight = Math.max(1, Math.round(bitmap.height * scale));

  const canvas = document.createElement("canvas");
  canvas.width = targetWidth;
  canvas.height = targetHeight;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    bitmap.close();
    return { ok: false, reason: "invalid_file" };
  }

  ctx.drawImage(bitmap, 0, 0, targetWidth, targetHeight);
  bitmap.close();

  // Sample a smaller grid for fast brightness + gradient variance check.
  const sampleW = 160;
  const sampleH = Math.max(1, Math.round((targetHeight / targetWidth) * sampleW));
  const sampleCanvas = document.createElement("canvas");
  sampleCanvas.width = sampleW;
  sampleCanvas.height = sampleH;
  const sCtx = sampleCanvas.getContext("2d");
  if (!sCtx) {
    return { ok: false, reason: "invalid_file" };
  }
  sCtx.drawImage(canvas, 0, 0, sampleW, sampleH);
  const { data } = sCtx.getImageData(0, 0, sampleW, sampleH);

  let sumLum = 0;
  const gray = new Float32Array(sampleW * sampleH);
  for (let i = 0; i < sampleW * sampleH; i += 1) {
    const r = data[i * 4];
    const g = data[i * 4 + 1];
    const b = data[i * 4 + 2];
    const l = 0.299 * r + 0.587 * g + 0.114 * b;
    gray[i] = l;
    sumLum += l;
  }

  const avgLum = sumLum / (sampleW * sampleH);
  if (avgLum < 55) {
    return { ok: false, reason: "too_dark" };
  }

  // Approximate sharpness using mean horizontal+vertical gradient difference.
  let edgeSum = 0;
  let count = 0;
  for (let y = 1; y < sampleH - 1; y += 1) {
    for (let x = 1; x < sampleW - 1; x += 1) {
      const idx = y * sampleW + x;
      const gx = Math.abs(gray[idx + 1] - gray[idx - 1]);
      const gy = Math.abs(gray[idx + sampleW] - gray[idx - sampleW]);
      edgeSum += gx + gy;
      count += 1;
    }
  }
  const avgEdge = count > 0 ? edgeSum / count : 0;
  if (avgEdge < 6) {
    return { ok: false, reason: "too_blurry" };
  }

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/jpeg", 0.82)
  );
  if (!blob) {
    return { ok: false, reason: "invalid_file" };
  }

  const compressedFile = new File([blob], "bill.jpg", { type: "image/jpeg" });
  return { ok: true, compressedFile };
}

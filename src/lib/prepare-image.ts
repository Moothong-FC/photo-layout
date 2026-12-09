const PHOTO_W = 1400;
const PHOTO_H = 1050;

async function loadBitmap(file: File): Promise<ImageBitmap> {
  try {
    return await createImageBitmap(file, { imageOrientation: "from-image" });
  } catch {
    const url = URL.createObjectURL(file);
    try {
      const img = new Image();
      img.decoding = "async";
      img.src = url;
      await img.decode();
      return await createImageBitmap(img);
    } finally {
      URL.revokeObjectURL(url);
    }
  }
}

function scaledCanvas(bitmap: ImageBitmap, maxEdge: number): HTMLCanvasElement {
  const scale = Math.min(1, maxEdge / Math.max(bitmap.width, bitmap.height));
  const w = Math.max(1, Math.round(bitmap.width * scale));
  const h = Math.max(1, Math.round(bitmap.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("canvas");
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(bitmap, 0, 0, w, h);
  return canvas;
}

function buildLut(data: Uint8ClampedArray): { lut: Uint8Array; gamma: number } {
  const hist = new Uint32Array(256);
  let samples = 0;
  for (let i = 0; i < data.length; i += 16) {
    const y = (data[i] * 54 + data[i + 1] * 183 + data[i + 2] * 19) >> 8;
    hist[y] += 1;
    samples += 1;
  }
  const lowTarget = samples * 0.005;
  const highTarget = samples * 0.005;
  let lo = 0;
  let hi = 255;
  let acc = 0;
  for (let i = 0; i < 256; i += 1) {
    acc += hist[i];
    if (acc >= lowTarget) {
      lo = i;
      break;
    }
  }
  acc = 0;
  for (let i = 255; i >= 0; i -= 1) {
    acc += hist[i];
    if (acc >= highTarget) {
      hi = i;
      break;
    }
  }
  if (hi - lo < 16) {
    lo = 0;
    hi = 255;
  }
  acc = 0;
  let median = 128;
  const midTarget = samples * 0.5;
  for (let i = 0; i < 256; i += 1) {
    acc += hist[i];
    if (acc >= midTarget) {
      median = i;
      break;
    }
  }
  let gamma = 1;
  if (median < 78) gamma = 0.84;
  else if (median < 108) gamma = 0.92;
  else if (median > 186) gamma = 1.08;
  else if (median > 168) gamma = 1.04;

  const lut = new Uint8Array(256);
  const span = hi - lo || 1;
  for (let i = 0; i < 256; i += 1) {
    let x = (i - lo) / span;
    if (x < 0) x = 0;
    if (x > 1) x = 1;
    x = Math.pow(x, gamma);
    const s = x * x * (3 - 2 * x);
    x = x * 0.7 + s * 0.3;
    const contrasted = (x - 0.5) * 1.06 + 0.5;
    lut[i] = Math.round(Math.min(1, Math.max(0, contrasted)) * 255);
  }
  return { lut, gamma };
}

function toneMap(data: Uint8ClampedArray, w: number, h: number) {
  const { lut } = buildLut(data);
  const cx = (w - 1) / 2;
  const cy = (h - 1) / 2;
  const maxR = Math.hypot(cx, cy) || 1;
  for (let y = 0; y < h; y += 1) {
    for (let x = 0; x < w; x += 1) {
      const p = (y * w + x) * 4;
      let r = lut[data[p]];
      let g = lut[data[p + 1]];
      let b = lut[data[p + 2]];
      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      const sat = max === 0 ? 0 : (max - min) / max;
      const boost = 0.18 * (1 - sat);
      const yv = r * 0.2126 + g * 0.7152 + b * 0.0722;
      r = yv + (r - yv) * (1 + boost);
      g = yv + (g - yv) * (1 + boost);
      b = yv + (b - yv) * (1 + boost);
      r *= 1.018;
      b *= 0.982;
      const rad = Math.hypot(x - cx, y - cy) / maxR;
      const fall = 1 - 0.1 * rad * rad;
      data[p] = r * fall;
      data[p + 1] = g * fall;
      data[p + 2] = b * fall;
    }
  }
}

function sharpen(data: Uint8ClampedArray, w: number, h: number) {
  const src = new Uint8ClampedArray(data);
  for (let y = 1; y < h - 1; y += 1) {
    for (let x = 1; x < w - 1; x += 1) {
      const i = (y * w + x) * 4;
      const up = i - w * 4;
      const down = i + w * 4;
      for (let c = 0; c < 3; c += 1) {
        const center = src[i + c];
        const acc = center * 5 - src[i - 4 + c] - src[i + 4 + c] - src[up + c] - src[down + c];
        data[i + c] = center + (acc - center) * 0.38;
      }
    }
  }
}

export async function preparePhoto(file: File): Promise<string> {
  const bitmap = await loadBitmap(file);
  try {
    const sw = bitmap.width;
    const sh = bitmap.height;
    const target = 4 / 3;
    const ratio = sw / sh;
    let sx = 0;
    let sy = 0;
    let cw = sw;
    let ch = sh;
    if (ratio > target) {
      cw = sh * target;
      sx = (sw - cw) / 2;
    } else if (ratio < target) {
      ch = sw / target;
      sy = (sh - ch) / 2;
    }
    const canvas = document.createElement("canvas");
    canvas.width = PHOTO_W;
    canvas.height = PHOTO_H;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) throw new Error("canvas");
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(bitmap, sx, sy, cw, ch, 0, 0, PHOTO_W, PHOTO_H);
    const image = ctx.getImageData(0, 0, PHOTO_W, PHOTO_H);
    toneMap(image.data, PHOTO_W, PHOTO_H);
    sharpen(image.data, PHOTO_W, PHOTO_H);
    ctx.putImageData(image, 0, 0);
    return canvas.toDataURL("image/jpeg", 0.9);
  } finally {
    bitmap.close();
  }
}

export async function prepareBackground(file: File): Promise<string> {
  const bitmap = await loadBitmap(file);
  try {
    return scaledCanvas(bitmap, 2000).toDataURL("image/jpeg", 0.86);
  } finally {
    bitmap.close();
  }
}

export async function prepareLogo(file: File): Promise<string> {
  const bitmap = await loadBitmap(file);
  try {
    return scaledCanvas(bitmap, 800).toDataURL("image/png");
  } finally {
    bitmap.close();
  }
}

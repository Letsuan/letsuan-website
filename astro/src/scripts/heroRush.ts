// 第 3 張輪播開場：實景照片本身高速由上往下衝，拖影隨減速收短，最後停在實景上。
// 照片頂端（天花板）和底端（地板）都很暗，所以上下循環接起來看不出接縫。

const RUSH = 2.8; // 衝刺秒數
const SCREENS = 6; // 衝刺期間經過幾個畫面高度
const HOLD = 3.0; // 開始淡出的時間
const FADE = 1.1; // 淡出秒數
const DELAY = 320; // 投影片開始滑入前的等待（毫秒），與輪播切換一致
// 預先做好的拖影長度（相對畫面高度），播放時在相鄰兩級之間混合
const BLUR_STEPS = [0, 0.03, 0.08, 0.18, 0.45];

type Frames = { key: string; levels: HTMLCanvasElement[] };
const cache = new WeakMap<HTMLCanvasElement, Frames>();
const running = new WeakMap<HTMLCanvasElement, number>();

function blank(w: number, h: number) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

// 上下循環地畫一張圖：超出底部的部分從頂端接回來
function drawWrapped(ctx: CanvasRenderingContext2D, src: CanvasImageSource, offset: number, h: number) {
  const y = ((offset % h) + h) % h;
  ctx.drawImage(src, 0, y);
  ctx.drawImage(src, 0, y - h);
}

// 垂直拖影：反覆與位移後的自己各半混合，幾次就能得到很長的均勻拖影
function smear(sharp: HTMLCanvasElement, length: number) {
  let current = sharp;
  for (let d = length / 2; d >= 1; d /= 2) {
    const next = blank(sharp.width, sharp.height);
    const ctx = next.getContext('2d')!;
    ctx.drawImage(current, 0, 0);
    ctx.globalAlpha = 0.5;
    drawWrapped(ctx, current, d, sharp.height);
    current = next;
  }
  if (current === sharp) return sharp;
  const centered = blank(sharp.width, sharp.height);
  drawWrapped(centered.getContext('2d')!, current, -length / 2, sharp.height);
  return centered;
}

// 照 <img> 的 object-fit: cover 與 object-position 裁切，停下時才能和實景對齊
function prepare(canvas: HTMLCanvasElement, img: HTMLImageElement): Frames | null {
  const boxW = canvas.offsetWidth;
  const boxH = canvas.offsetHeight;
  if (!boxW || !boxH || !img.naturalWidth) return null;
  const w = Math.min(boxW, 1280);
  const h = Math.round((w * boxH) / boxW);
  const position = getComputedStyle(img).objectPosition;
  const key = `${w}x${h} ${position} ${img.currentSrc}`;
  const known = cache.get(canvas);
  if (known?.key === key) return known;

  const [px, py] = position.split(' ').map((v) => parseFloat(v) / 100);
  const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
  const dw = img.naturalWidth * scale;
  const dh = img.naturalHeight * scale;
  const sharp = blank(w, h);
  sharp.getContext('2d')!.drawImage(img, (w - dw) * px, (h - dh) * py, dw, dh);

  const frames = { key, levels: BLUR_STEPS.map((step) => smear(sharp, step * h)) };
  cache.set(canvas, frames);
  return frames;
}

function draw(canvas: HTMLCanvasElement, { levels }: Frames, t: number) {
  const { width: w, height: h } = levels[0];
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }
  const ctx = canvas.getContext('2d')!;
  const p = Math.min(t / RUSH, 1);
  const travelled = SCREENS * h * (1 - Math.pow(1 - p, 3.5));
  const offset = travelled - SCREENS * h; // 結束時剛好是 0
  const speed = (SCREENS * h * 3.5 * Math.pow(1 - p, 2.5)) / RUSH; // 每秒像素
  const blur = Math.min((speed * 0.06) / h, BLUR_STEPS[BLUR_STEPS.length - 1]);

  let i = 0;
  while (i < BLUR_STEPS.length - 2 && blur > BLUR_STEPS[i + 1]) i++;
  const mix = (blur - BLUR_STEPS[i]) / (BLUR_STEPS[i + 1] - BLUR_STEPS[i]);

  ctx.globalAlpha = 1;
  drawWrapped(ctx, levels[i], offset, h);
  ctx.globalAlpha = Math.max(0, Math.min(mix, 1));
  drawWrapped(ctx, levels[i + 1], offset, h);
}

/** 先把照片載入、做好拖影，切到這張時才不會卡頓 */
export async function warmUpRush(layer: HTMLElement) {
  const canvas = layer.querySelector<HTMLCanvasElement>('.ltsuan-hero-rush');
  const img = layer.querySelector<HTMLImageElement>('.ltsuan-hero-bg-img');
  if (!canvas || !img) return;
  img.loading = 'eager';
  try {
    await img.decode();
  } catch {
    return;
  }
  prepare(canvas, img);
}

export function startRush(layer: HTMLElement) {
  const canvas = layer.querySelector<HTMLCanvasElement>('.ltsuan-hero-rush');
  const img = layer.querySelector<HTMLImageElement>('.ltsuan-hero-bg-img');
  if (!canvas || !img) return;
  cancelAnimationFrame(running.get(canvas) ?? 0);
  canvas.style.opacity = '0';
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  // 照片還沒載好就略過特效，直接顯示實景
  const frames = img.complete ? prepare(canvas, img) : null;
  if (!frames) return;

  const start = performance.now() + DELAY;
  draw(canvas, frames, 0);
  canvas.style.opacity = '1';
  const tick = (now: number) => {
    const t = Math.max(0, (now - start) / 1000);
    if (t >= HOLD + FADE) {
      canvas.style.opacity = '0';
      return;
    }
    if (t < HOLD) draw(canvas, frames, t);
    else canvas.style.opacity = String(1 - (t - HOLD) / FADE);
    running.set(canvas, requestAnimationFrame(tick));
  };
  running.set(canvas, requestAnimationFrame(tick));
}

export function responsiveSrcset(path: string, ext: string, fullWidth: number, tierWidths: number[] = [960, 1920, 2880]): string {
  const base = path.replace(/\.(jpg|jpeg|png|webp)$/i, '');
  const tiers = tierWidths.filter((w) => w < fullWidth);
  const parts = tiers.map((w) => `${base}-${w}w.${ext} ${w}w`);
  parts.push(`${base}.${ext} ${fullWidth}w`);
  return parts.join(', ');
}

export function avifPath(path: string): string {
  return path.replace(/\.(jpg|jpeg|png|webp)$/i, '.avif');
}

// sizes for a full-screen object-fit:cover photo. On screens narrower than the photo (phones) the
// drawn width follows the screen HEIGHT, so 100vw would pick a file far too small and look blurry.
export function coverSizes(width: number, height: number): string {
  return `(max-aspect-ratio: ${width}/${height}) ${Math.ceil((width / height) * 105)}vh, 100vw`;
}

/**
 * WCAG contrast helpers. The simulated apps use the real apps' colours, which are sometimes too
 * light for small text (WhatsApp's green time stamp, coloured sender names). `readable` keeps the
 * colour's hue and darkens it (or lightens it on a dark background) just enough for 4.5:1.
 */
const hex = (value: string): [number, number, number] | null => {
  const m = /^#?([0-9a-f]{6})$/i.exec(value.trim());
  if (!m) return null;
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

const luminance = ([r, g, b]: [number, number, number]) => {
  const c = [r, g, b].map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};

export function contrastRatio(a: string, b: string): number {
  const x = hex(a);
  const y = hex(b);
  if (!x || !y) return 21;
  const [l1, l2] = [luminance(x), luminance(y)].sort((p, q) => q - p);
  return (l1 + 0.05) / (l2 + 0.05);
}

const toHex = (rgb: number[]) => `#${rgb.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`.toUpperCase();

/** `color` as text on `background`, mixed towards black (or white) until it reaches `min` (4.5:1 for normal text). */
export function readable(color: string, background = '#FFFFFF', min = 4.5): string {
  const fg = hex(color);
  const bg = hex(background) ?? [255, 255, 255];
  if (!fg) return color;
  if (contrastRatio(color, toHex(bg)) >= min) return color;
  const towards = luminance(bg) > 0.4 ? 0 : 255;
  for (let step = 1; step <= 20; step++) {
    const k = step / 20;
    const mixed = toHex(fg.map((v) => v + (towards - v) * k));
    if (contrastRatio(mixed, toHex(bg)) >= min) return mixed;
  }
  return towards === 0 ? '#000000' : '#FFFFFF';
}

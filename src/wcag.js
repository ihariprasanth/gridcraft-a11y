/**
 * WCAG 2.1 relative luminance and contrast ratio calculator.
 */
export function hexToRgb(hex) {
  const clean = hex.trim().replace(/^#/, '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) throw new Error(`Invalid hex color: ${hex}`);
  return [
    parseInt(full.slice(0, 2), 16),
    parseInt(full.slice(2, 4), 16),
    parseInt(full.slice(4, 6), 16),
  ];
}

export function relativeLuminance(hex) {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(fgHex, bgHex) {
  const l1 = relativeLuminance(fgHex);
  const l2 = relativeLuminance(bgHex);
  const hi = Math.max(l1, l2);
  const lo = Math.min(l1, l2);
  return Number(((hi + 0.05) / (lo + 0.05)).toFixed(2));
}

export function wcagRating(ratio) {
  return {
    ratio,
    aaNormal: ratio >= 4.5,
    aaLarge: ratio >= 3.0,
    aaaNormal: ratio >= 7.0,
  };
}

export function generateGridCss({ cols, gapPx, minTrackPx, areas }) {
  const tracks = minTrackPx > 0
    ? `repeat(auto-fit, minmax(${minTrackPx}px, 1fr))`
    : `repeat(${cols}, minmax(0, 1fr))`;
  const lines = [
    '.grid-layout {',
    '  display: grid;',
    `  grid-template-columns: ${tracks};`,
    `  gap: ${gapPx}px;`,
    '}',
  ];
  for (const area of areas) {
    if (area.span > 1) {
      lines.push(`.grid-item-${area.id} { grid-column: span ${area.span}; }`);
    }
  }
  return lines.join('\n');
}

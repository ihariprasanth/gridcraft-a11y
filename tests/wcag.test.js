import { describe, expect, it } from 'vitest';
import { contrastRatio, generateGridCss, wcagRating } from '../src/wcag.js';

describe('WCAG 2.1 contrast calculator', () => {
  it('computes 21:1 for pure black on white', () => {
    expect(contrastRatio('#000000', '#FFFFFF')).toBe(21);
    const r = wcagRating(21);
    expect(r.aaNormal && r.aaLarge && r.aaaNormal).toBe(true);
  });

  it('flags low contrast pairs accurately', () => {
    const r = wcagRating(contrastRatio('#777777', '#888888'));
    expect(r.aaNormal).toBe(false);
    expect(r.aaLarge).toBe(false);
  });
});

describe('grid CSS exporter', () => {
  it('generates valid grid-template-columns and spans', () => {
    const css = generateGridCss({ cols: 3, gapPx: 12, minTrackPx: 0, areas: [{ id: 'hdr', span: 3 }] });
    expect(css).toContain('repeat(3, minmax(0, 1fr))');
    expect(css).toContain('gap: 12px;');
    expect(css).toContain('grid-column: span 3;');
  });
});

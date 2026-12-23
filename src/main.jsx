import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { contrastRatio, generateGridCss, wcagRating } from './wcag.js';

function App() {
  const [cols, setCols] = useState(3);
  const [gapPx, setGapPx] = useState(16);
  const [minTrackPx, setMinTrackPx] = useState(0);
  const [fg, setFg] = useState('#e2e8f0');
  const [bg, setBg] = useState('#0f172a');
  const [areas, setAreas] = useState([
    { id: 'header', label: 'Header', span: 3 },
    { id: 'nav', label: 'Sidebar', span: 1 },
    { id: 'main', label: 'Main Content', span: 2 },
    { id: 'footer', label: 'Footer', span: 3 },
  ]);

  const wcag = useMemo(() => {
    try { return wcagRating(contrastRatio(fg, bg)); } catch { return null; }
  }, [fg, bg]);

  const css = useMemo(() => generateGridCss({ cols, gapPx, minTrackPx, areas }), [cols, gapPx, minTrackPx, areas]);

  const updateSpan = (id, delta) => {
    setAreas((prev) => prev.map((a) => (a.id === id ? { ...a, span: Math.min(cols, Math.max(1, a.span + delta)) } : a)));
  };

  return (
    <main style={{ maxWidth: 1020, margin: '0 auto', padding: 20, fontFamily: 'system-ui' }}>
      <h1>GridCraft A11y</h1>
      <p style={{ color: '#475569' }}>Responsive CSS Grid Builder with Live WCAG 2.1 Contrast Auditing</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginBottom: 16 }}>
        <label>Columns <input type="number" min={1} max={6} value={cols} onChange={(e) => setCols(Number(e.target.value))} /></label>
        <label>Gap (px) <input type="number" min={0} max={48} value={gapPx} onChange={(e) => setGapPx(Number(e.target.value))} /></label>
        <label>Auto-fit min (px, 0=fixed) <input type="number" min={0} max={400} value={minTrackPx} onChange={(e) => setMinTrackPx(Number(e.target.value))} /></label>
        <label>Text Color <input type="color" value={fg} onChange={(e) => setFg(e.target.value)} /></label>
        <label>Background <input type="color" value={bg} onChange={(e) => setBg(e.target.value)} /></label>
      </div>
      {wcag && (
        <div role="status" style={{ padding: 10, borderRadius: 8, background: '#f1f5f9', marginBottom: 16 }}>
          Contrast: <strong>{wcag.ratio}:1</strong> · AA Normal: <strong>{wcag.aaNormal ? 'PASS' : 'FAIL'}</strong> · AA Large: <strong>{wcag.aaLarge ? 'PASS' : 'FAIL'}</strong> · AAA: <strong>{wcag.aaaNormal ? 'PASS' : 'FAIL'}</strong>
        </div>
      )}
      <section style={{ display: 'grid', gridTemplateColumns: minTrackPx > 0 ? `repeat(auto-fit, minmax(${minTrackPx}px, 1fr))` : `repeat(${cols}, minmax(0, 1fr))`, gap: gapPx, marginBottom: 16 }}>
        {areas.map((a) => (
          <div key={a.id} style={{ gridColumn: `span ${Math.min(cols, a.span)}`, background: bg, color: fg, padding: 16, borderRadius: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <strong>{a.label} ({a.span})</strong>
            <span>
              <button type="button" aria-label={`Shrink ${a.label}`} onClick={() => updateSpan(a.id, -1)}>-</button>{' '}
              <button type="button" aria-label={`Expand ${a.label}`} onClick={() => updateSpan(a.id, 1)}>+</button>
            </span>
          </div>
        ))}
      </section>
      <pre style={{ background: '#0f172a', color: '#e2e8f0', padding: 14, borderRadius: 8, overflowX: 'auto' }}>{css}</pre>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);

import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { contrastRatio, generateGridCss, wcagRating } from './wcag.js';
import './styles.css';

function App() {
  const [cols, setCols] = useState(3);
  const [gapPx, setGapPx] = useState(16);
  const [minTrackPx, setMinTrackPx] = useState(0);
  const [fg, setFg] = useState('#1e293b');
  const [bg, setBg] = useState('#dbeafe');
  const [copied, setCopied] = useState(false);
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

  const copyCss = async () => {
    try {
      await navigator.clipboard.writeText(css);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main className="studio">
      <header className="studio-header">
        <div>
          <h1>GridCraft A11y</h1>
          <p className="lead">Responsive CSS Grid Blueprint Studio with Live WCAG 2.1 Contrast Checks</p>
        </div>
        <span className="badge">WCAG 2.1 · CSS GRID</span>
      </header>

      <section className="panel" aria-label="Grid controls">
        <div className="controls">
          <label className="field">Columns
            <input type="number" min={1} max={6} value={cols} onChange={(e) => setCols(Math.max(1, Number(e.target.value)))} />
          </label>
          <label className="field">Gap (px)
            <input type="number" min={0} max={48} value={gapPx} onChange={(e) => setGapPx(Math.max(0, Number(e.target.value)))} />
          </label>
          <label className="field">Auto-fit min (px, 0 = fixed)
            <input type="number" min={0} max={400} value={minTrackPx} onChange={(e) => setMinTrackPx(Math.max(0, Number(e.target.value)))} />
          </label>
          <label className="field">Foreground Color
            <input type="color" value={fg} onChange={(e) => setFg(e.target.value)} />
          </label>
          <label className="field">Surface Background
            <input type="color" value={bg} onChange={(e) => setBg(e.target.value)} />
          </label>
        </div>

        {wcag && (
          <div className="wcag-strip" role="status">
            <span className="chip ratio">Ratio {wcag.ratio}:1</span>
            <span className={`chip ${wcag.aaNormal ? 'pass' : 'fail'}`}>AA Normal {wcag.aaNormal ? 'PASS' : 'FAIL'}</span>
            <span className={`chip ${wcag.aaLarge ? 'pass' : 'fail'}`}>AA Large {wcag.aaLarge ? 'PASS' : 'FAIL'}</span>
            <span className={`chip ${wcag.aaaNormal ? 'pass' : 'fail'}`}>AAA Normal {wcag.aaaNormal ? 'PASS' : 'FAIL'}</span>
          </div>
        )}
      </section>

      <section className="panel" aria-label="Live layout preview">
        <div style={{ display: 'grid', gridTemplateColumns: minTrackPx > 0 ? `repeat(auto-fit, minmax(${minTrackPx}px, 1fr))` : `repeat(${cols}, minmax(0, 1fr))`, gap: gapPx }}>
          {areas.map((a) => (
            <div key={a.id} style={{ gridColumn: `span ${Math.min(cols, a.span)}`, background: bg, color: fg, padding: '16px 18px', borderRadius: 8, border: '1px dashed rgba(15,23,42,0.28)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong>{a.label} · {a.span} col</strong>
              <span style={{ display: 'inline-flex', gap: 6 }}>
                <button type="button" className="grid-btn" aria-label={`Shrink ${a.label}`} onClick={() => updateSpan(a.id, -1)}>−</button>
                <button type="button" className="grid-btn" aria-label={`Expand ${a.label}`} onClick={() => updateSpan(a.id, 1)}>+</button>
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="panel" aria-label="Exported CSS">
        <div className="code-head">
          <span>Generated CSS Stylesheet</span>
          <button type="button" className="copy-btn" onClick={copyCss}>{copied ? 'Copied!' : 'Copy CSS'}</button>
        </div>
        <pre className="css-out">{css}</pre>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);

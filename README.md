# gridcraft-a11y

**Live Demo:** https://gridcraft-a11y.vercel.app

An accessible **React + Vite** responsive CSS Grid layout builder with real-time **WCAG 2.1 contrast auditing** (`AA Normal`, `AA Large`, `AAA`) and clean CSS export, styled with an **Architectural Blueprint Studio** theme.

## Architecture

```mermaid
flowchart LR
    Controls["Grid & Color Controls"] --> WCAG["wcag.js<br/>Relative Luminance & Contrast"]
    Controls --> CSS["generateGridCss()<br/>Clean Exportable CSS"]
    WCAG --> Preview["Live Accessible Grid Preview"]
```

## Setup & Tests

```bash
npm install
npm test
npm run build
```

## License

MIT License — see [LICENSE](LICENSE).

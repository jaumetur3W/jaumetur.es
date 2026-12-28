/**
 * Ilustración de cabecera propia de cada proyecto (SVG decorativo, aria-hidden).
 * Formas únicas y sin texturas repetitivas; los colores salen de las variables
 * --pj-bg / --pj-fg / --pj-accent / --pj-on que inyecta la ficha.
 */
const A = "var(--pj-accent)";
const F = "var(--pj-fg)";
const B = "var(--pj-bg)";

const wrap = (inner: string, extra = "") =>
  `<svg class="pj-deco" viewBox="0 0 1440 640" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false" ${extra}>${inner}</svg>`;

export const projectDeco: Record<string, string> = {
  // Ristorante Borgia: arcos concéntricos de trazo fino (el arco de su logotipo)
  "pizzeria-xativa": wrap(`
    <g fill="none" style="stroke:${A}" stroke-linecap="round">
      <path class="pj-draw" pathLength="1" style="--d:0.08s" d="M1000 640 V330 a230 230 0 0 1 460 0 V640" stroke-width="1.5" opacity="0.34"/>
      <path class="pj-draw" pathLength="1" style="--d:0.24s" d="M1050 640 V332 a180 180 0 0 1 360 0 V640" stroke-width="1" opacity="0.24"/>
      <path class="pj-draw" pathLength="1" style="--d:0.4s" d="M1100 640 V334 a130 130 0 0 1 260 0 V640" stroke-width="1" opacity="0.18"/>
    </g>`),

  // TRIVOX: red hexagonal de triángulos suaves detrás de la tarjeta de juego
  trivox: wrap(`
    <g fill="none" stroke-width="1.5" stroke-linejoin="round" opacity="0.22" style="stroke:${A}">
      <polygon class="pj-draw" pathLength="1" style="--d:0.05s" points="1040,180 1180,100 1320,180 1320,340 1180,420 1040,340"/>
      <path class="pj-draw" pathLength="1" style="--d:0.22s" d="M1040,180 L1320,340 M1320,180 L1040,340 M1180,100 L1180,420"/>
      <polygon class="pj-draw" pathLength="1" style="--d:0.35s" points="900,260 1040,180 1040,340"/>
      <polygon class="pj-draw" pathLength="1" style="--d:0.42s" points="1320,180 1460,260 1320,340"/>
    </g>
    <g opacity="0.45">
      <circle class="pj-node" style="--d:0s" cx="1180" cy="100" r="8" fill="#f9a8c9"/>
      <circle class="pj-node" style="--d:0.5s" cx="1040" cy="180" r="8" fill="#a5d8f3"/>
      <circle class="pj-node" style="--d:1s;fill:${A}" cx="1320" cy="180" r="8"/>
      <circle class="pj-node" style="--d:1.5s;fill:${A}" cx="1180" cy="260" r="9"/>
      <circle class="pj-node" style="--d:2s" cx="1040" cy="340" r="8" fill="#f9a8c9"/>
      <circle class="pj-node" style="--d:2.5s" cx="1320" cy="340" r="8" fill="#a5d8f3"/>
      <circle class="pj-node" style="--d:3s" cx="1180" cy="420" r="8" fill="#f9a8c9"/>
    </g>`),

  // SaaS limpio: manchas de luz suaves con deriva orgánica
  worksy: wrap(`
    <defs><filter id="pj-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="70"/></filter></defs>
    <circle class="pj-blob" style="fill:${A};--d:0s" cx="260" cy="170" r="210" opacity="0.32" filter="url(#pj-blur)"/>
    <circle class="pj-blob" style="--d:2s" cx="1180" cy="120" r="240" fill="#a5b4fc" opacity="0.5" filter="url(#pj-blur)"/>
    <circle class="pj-blob" style="--d:4s" cx="760" cy="560" r="230" fill="#67e8f9" opacity="0.4" filter="url(#pj-blur)"/>`),

  // Telemetría: gráfica de línea que sube con picos
  "dashboard-telemetria": wrap(`
    <defs><linearGradient id="pj-area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:${A}" stop-opacity="0.35"/><stop offset="1" style="stop-color:${A}" stop-opacity="0"/></linearGradient></defs>
    <path class="pj-area-fade" d="M0 610 L200 595 L380 600 L560 550 L700 570 L840 480 L980 510 L1120 370 L1260 410 L1440 260 V640 H0Z" fill="url(#pj-area)"/>
    <path class="pj-draw" pathLength="1" style="--d:0.08s;stroke:${A}" d="M0 610 L200 595 L380 600 L560 550 L700 570 L840 480 L980 510 L1120 370 L1260 410 L1440 260" fill="none" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
    <circle class="pj-node" style="--d:0.4s;fill:${A}" cx="1120" cy="370" r="9"/><circle class="pj-node" style="--d:1.2s;fill:${A}" cx="840" cy="480" r="9"/>`),

  // Pipeline: nodos conectados en una línea con salto
  "pipeline-cicd": wrap(`
    <path class="pj-draw" pathLength="1" style="--d:0.08s;stroke:${A}" d="M-20 560 H580 C660 560 660 510 740 510 H960 C1040 510 1040 560 1120 560 H1460" fill="none" stroke-width="5" stroke-linecap="round"/>
    <g style="fill:${B};stroke:${A}" stroke-width="5">
      <circle class="pj-step" style="--d:0.15s" cx="250" cy="560" r="18"/><circle class="pj-step" style="--d:0.35s" cx="740" cy="510" r="18"/><circle class="pj-step" style="--d:0.55s" cx="920" cy="510" r="18"/><circle class="pj-step" style="--d:0.75s" cx="1120" cy="560" r="18"/><circle class="pj-step" style="--d:0.95s" cx="1290" cy="560" r="18"/>
    </g>
    <circle class="pj-node" style="--d:1.1s;fill:${A}" cx="1290" cy="560" r="8"/>
    <g font-family="ui-monospace, Menlo, monospace" font-size="20" style="fill:${F}" opacity="0.75" text-anchor="middle">
      <text x="250" y="604">build</text><text x="740" y="554">test</text><text x="920" y="554">scan</text><text x="1120" y="604">deploy</text><text x="1290" y="604">live</text>
    </g>`),

  // Editorial de arquitectura: círculos y una línea que se cruzan
  "forma-espacio": wrap(`
    <circle class="pj-draw" pathLength="1" style="--d:0.08s;stroke:${F}" cx="1090" cy="330" r="270" fill="none" stroke-width="2"/>
    <circle class="pj-draw" pathLength="1" style="--d:0.28s;stroke:${F}" cx="1250" cy="330" r="270" fill="none" stroke-width="2" opacity="0.5"/>
    <circle class="pj-rise" style="--d:0.15s;fill:${A}" cx="1090" cy="330" r="120"/>
    <path class="pj-draw" pathLength="1" style="--d:0.4s;stroke:${F}" d="M520 700 L1420 -40" stroke-width="2"/>`),

  // Finca: colinas suaves y sol
  fincarural: wrap(`
    <circle class="pj-rise" style="--d:0.1s;fill:${A}" cx="1130" cy="170" r="96" opacity="0.85"/>
    <path class="pj-rise" style="--d:0.16s;fill:${F}" d="M0 520 C220 430 420 560 700 480 S1180 420 1440 500 V640 H0Z" opacity="0.12"/>
    <path class="pj-rise" style="--d:0.26s;fill:${A}" d="M0 570 C260 500 520 610 820 540 S1250 520 1440 560 V640 H0Z" opacity="0.55"/>
    <path class="pj-rise" style="--d:0.36s;fill:${F}" d="M0 610 C300 570 620 640 940 600 S1320 590 1440 610 V640 H0Z" opacity="0.9"/>`),
};

export const getDeco = (id: string): string => projectDeco[id] ?? "";

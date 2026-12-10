/* ==========================================================================
   Thumbnail proyek: diagram teknis inline SVG (viewBox 320×180).
   Biru = jalur data/sinyal, oranye = titik penting. Tanpa angka pengukuran.
   ========================================================================== */

(() => {
  'use strict';

  const B = '#4F8BFF';
  const O = '#FF6B2C';
  const T = '#9AA6BE';

  // Latar navy + grid + filter glow (id unik per diagram)
  const frame = (id, body) => `
<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="${id}-bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0F1A3A"/><stop offset="1" stop-color="#0A1128"/>
    </linearGradient>
    <pattern id="${id}-grid" width="16" height="16" patternUnits="userSpaceOnUse">
      <path d="M16 0H0V16" fill="none" stroke="#1B2850" stroke-width="0.6"/>
    </pattern>
    <filter id="${id}-glow" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="2.2" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>
  <rect width="320" height="180" fill="url(#${id}-bg)"/>
  <rect width="320" height="180" fill="url(#${id}-grid)" opacity=".7"/>
  ${body}
</svg>`;

  const label = (x, y, text, color = T, anchor = 'middle') =>
    `<text x="${x}" y="${y}" fill="${color}" font-family="JetBrains Mono, monospace" font-size="8" letter-spacing=".6" text-anchor="${anchor}">${text}</text>`;

  const tag = (x, y, w, text, color = B) => `
    <rect x="${x - w / 2}" y="${y - 8}" width="${w}" height="14" rx="3" fill="#0B1430" stroke="${color}" stroke-opacity=".7"/>
    ${label(x, y + 2, text, '#DCE4F5')}`;

  const DIAGRAMS = {
    /* 1. IoT Fogponic: panel sensor + grafik waveform */
    fogponic: frame('dg1', `
      ${[['KELEMBAPAN', 'RH %', 24], ['SUHU', '°C', 120], ['pH AIR', 'pH', 216]].map(([name, unit, x]) => `
        <rect x="${x}" y="16" width="80" height="40" rx="6" fill="#0B1430" stroke="${B}" stroke-opacity=".45"/>
        ${label(x + 40, 34, unit, B)}
        <rect x="${x + 12}" y="40" width="56" height="3" rx="1.5" fill="#1B2850"/>
        <rect x="${x + 12}" y="40" width="34" height="3" rx="1.5" fill="${O}"/>
        ${label(x + 40, 52, name, T)}`).join('')}
      <rect x="24" y="68" width="272" height="96" rx="6" fill="#0B1430" stroke="${B}" stroke-opacity=".3"/>
      <path d="M32 140 C44 140 46 112 56 112 S68 146 80 140 92 98 104 98 116 150 128 136 140 118 152 120 164 92 176 92 188 140 200 134 212 110 224 112 236 82 248 82 260 136 272 132 288 118 288 118"
        fill="none" stroke="${B}" stroke-width="1.8" filter="url(#dg1-glow)"/>
      <path d="M32 140 C44 140 46 112 56 112 S68 146 80 140 92 98 104 98 116 150 128 136 140 118 152 120 164 92 176 92 188 140 200 134 212 110 224 112 236 82 248 82 260 136 272 132 288 118 288 118 V160 H32Z"
        fill="${B}" opacity=".08"/>
      <circle cx="236" cy="82" r="3" fill="${O}" filter="url(#dg1-glow)"/>
      ${label(36, 80, 'SENSOR LOG', T, 'start')}
      ${label(284, 80, 'MIST', O, 'end')}`),

    /* 2. Antena mikrostrip: patch + kurva return loss */
    antenna: frame('dg2', `
      <rect x="28" y="30" width="110" height="120" rx="4" fill="#0B1430" stroke="${B}" stroke-opacity=".35"/>
      <rect x="48" y="50" width="70" height="56" fill="${O}" fill-opacity=".14" stroke="${O}" stroke-width="1.5" filter="url(#dg2-glow)"/>
      <rect x="80" y="106" width="6" height="44" fill="${O}" fill-opacity=".5" stroke="${O}"/>
      <path d="M58 78 h50 M83 58 v40" stroke="${O}" stroke-opacity=".35" stroke-dasharray="3 3"/>
      ${label(83, 44, 'PATCH', O)}
      ${label(83, 164, 'FEED', T)}
      <path d="M160 40 V150 H300" fill="none" stroke="#2A3A66"/>
      <path d="M160 58 C200 58 214 60 222 88 C228 112 232 140 236 140 C240 140 244 112 250 88 C258 60 272 58 300 58"
        fill="none" stroke="${B}" stroke-width="2" filter="url(#dg2-glow)"/>
      <path d="M236 140 V150" stroke="${O}" stroke-dasharray="2 2"/>
      <circle cx="236" cy="140" r="3.2" fill="${O}" filter="url(#dg2-glow)"/>
      ${label(166, 34, 'S11 (dB)', B, 'start')}
      ${label(300, 164, 'FREQ', T, 'end')}
      ${label(236, 164, 'f₀', O)}`),

    /* 3. Jalur fiber optik: OLT → ODC → ODP → ONT */
    fiber: frame('dg3', `
      <path d="M20 96 H300" stroke="${O}" stroke-width="2.4" filter="url(#dg3-glow)"/>
      <path d="M20 96 H300" stroke="#FFD2B8" stroke-width=".8"/>
      ${[['OLT', 44], ['ODC', 124], ['ODP', 204], ['ONT', 280]].map(([n, x]) => `
        <circle cx="${x}" cy="96" r="16" fill="#0B1430" stroke="${O}" stroke-width="1.5" filter="url(#dg3-glow)"/>
        ${label(x, 99, n, '#F5F7FA')}`).join('')}
      ${[84, 164, 242].map((x) => `<circle cx="${x}" cy="96" r="2.6" fill="#FFE2CF"/>`).join('')}
      <path d="M84 96 V64" stroke="${O}" stroke-opacity=".5" stroke-dasharray="2 2"/>
      ${tag(84, 58, 58, 'LOSS dB', O)}
      <path d="M204 112 V132" stroke="${O}" stroke-opacity=".5" stroke-dasharray="2 2"/>
      ${tag(204, 140, 64, 'SPLIT 1:N', O)}
      ${label(20, 30, 'FTTH · PON', T, 'start')}
      ${label(300, 30, '1310/1490 nm', B, 'end')}
      <path d="M124 112 L150 150 M124 112 L110 150" stroke="${B}" stroke-opacity=".4"/>
      ${label(130, 162, 'DROP', T)}`),

    /* 4. Topologi jaringan: router, firewall, switch, AP */
    topology: frame('dg4', `
      <g stroke="${B}" stroke-width="1.2" filter="url(#dg4-glow)" fill="none">
        <path d="M160 40 L96 84 M160 40 L224 84 M96 84 L64 132 M96 84 L128 132 M224 84 L192 132 M224 84 L256 132 M160 40 L40 70 M160 40 L280 70 M128 132 L192 132"/>
      </g>
      ${[[96, 84], [224, 84], [64, 132], [128, 132], [192, 132], [256, 132], [40, 70], [280, 70]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4" fill="${B}"/>`).join('')}
      ${tag(160, 36, 54, 'RTR-01', O)}
      <circle cx="160" cy="40" r="3" fill="${O}" filter="url(#dg4-glow)"/>
      ${tag(40, 60, 30, 'FW')}
      ${tag(280, 60, 30, 'FW')}
      ${tag(96, 100, 46, 'SW-01')}
      ${tag(224, 100, 46, 'SW-02')}
      ${tag(64, 150, 42, 'AP-01')}
      ${tag(128, 150, 42, 'PC-LAN')}
      ${tag(192, 150, 42, 'SRV')}
      ${tag(256, 150, 42, 'AP-02')}`),

    /* 5. Web debit air: dashboard + grafik aliran */
    waterweb: frame('dg5', `
      <rect x="20" y="16" width="280" height="148" rx="8" fill="#0B1430" stroke="${B}" stroke-opacity=".4"/>
      <path d="M20 34 H300" stroke="${B}" stroke-opacity=".3"/>
      <circle cx="32" cy="25" r="2.5" fill="${O}"/><circle cx="41" cy="25" r="2.5" fill="#2A3A66"/><circle cx="50" cy="25" r="2.5" fill="#2A3A66"/>
      ${label(290, 28, 'WATER FLOW · DASHBOARD', T, 'end')}
      <rect x="32" y="44" width="72" height="34" rx="5" fill="#0F1A3A" stroke="${B}" stroke-opacity=".35"/>
      ${label(68, 58, 'DEBIT', T)}
      ${label(68, 71, 'L/min', B)}
      <rect x="32" y="86" width="72" height="34" rx="5" fill="#0F1A3A" stroke="${B}" stroke-opacity=".35"/>
      ${label(68, 100, 'VALVE', T)}
      <rect x="52" y="106" width="32" height="8" rx="4" fill="${O}" fill-opacity=".25" stroke="${O}"/>
      <circle cx="78" cy="110" r="3" fill="${O}"/>
      <rect x="32" y="128" width="72" height="24" rx="5" fill="#0F1A3A" stroke="${B}" stroke-opacity=".35"/>
      ${label(68, 143, 'DATABASE', T)}
      <path d="M116 140 L136 124 L156 130 L176 104 L196 112 L216 84 L236 96 L256 70 L288 78" fill="none" stroke="${B}" stroke-width="2" filter="url(#dg5-glow)"/>
      <path d="M116 140 L136 124 L156 130 L176 104 L196 112 L216 84 L236 96 L256 70 L288 78 V152 H116Z" fill="${B}" opacity=".1"/>
      <path d="M116 112 H288" stroke="${O}" stroke-dasharray="4 3" stroke-opacity=".7"/>
      ${label(288, 108, 'LIMIT', O, 'end')}
      <circle cx="256" cy="70" r="3" fill="${O}" filter="url(#dg5-glow)"/>`),

    /* 6. Floor Director: rundown + kamera + audio + garis cue */
    broadcast: frame('dg6', `
      ${[['SEG 1', 24, 60], ['SEG 2', 88, 84], ['SEG 3', 176, 56], ['CLOSE', 236, 60]].map(([n, x, w], i) => `
        <rect x="${x}" y="20" width="${w - 4}" height="20" rx="4" fill="${i === 1 ? O : '#0B1430'}" fill-opacity="${i === 1 ? '.2' : '1'}" stroke="${i === 1 ? O : B}" stroke-opacity=".6"/>
        ${label(x + (w - 4) / 2, 33, n, i === 1 ? '#FFD2B8' : T)}`).join('')}
      ${label(24, 54, 'RUNDOWN', T, 'start')}
      <circle cx="160" cy="112" r="18" fill="#0B1430" stroke="${O}" stroke-width="1.6" filter="url(#dg6-glow)"/>
      ${label(160, 115, 'FD', '#F5F7FA')}
      <g stroke="${O}" stroke-dasharray="4 3" stroke-opacity=".8" fill="none">
        <path d="M142 108 L74 96"/><path d="M178 108 L246 96"/><path d="M160 130 L160 150"/><path d="M160 94 L130 40"/>
      </g>
      ${tag(60, 92, 46, 'CAM 1')}
      ${tag(260, 92, 46, 'CAM 2')}
      ${tag(160, 158, 48, 'AUDIO')}
      ${tag(60, 140, 46, 'HOST')}
      <path d="M142 118 L84 136" stroke="${O}" stroke-dasharray="4 3" stroke-opacity=".8"/>
      ${tag(260, 140, 50, 'GUEST')}
      <path d="M178 118 L236 136" stroke="${O}" stroke-dasharray="4 3" stroke-opacity=".8"/>
      ${label(300, 54, 'CUE', O, 'end')}`)
  };

  window.CV_DIAGRAMS = DIAGRAMS;
})();

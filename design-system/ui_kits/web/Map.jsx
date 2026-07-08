/* Sweep Dreams — stylized vector map. Abstract Chicago grid: river, parks,
   street lattice, a highlighted ward polygon, the sweep route, and a star pin.
   Not a real tile map — a clean brand illustration of "where sweeping happens". */

function WardMap({ ward = 32, height = 420, active = true }) {
  // Street grid lines
  const vLines = [], hLines = [];
  for (let x = 60; x < 600; x += 60) vLines.push(x);
  for (let y = 48; y < 420; y += 54) hLines.push(y);

  return (
    <div style={{ position: 'relative', width: '100%', borderRadius: 'var(--radius-xl)', overflow: 'hidden', boxShadow: 'var(--shadow-map)', border: '1px solid var(--border-subtle)' }}>
      <svg viewBox="0 0 600 420" width="100%" height={height} style={{ display: 'block', background: '#EEF4F8' }}>
        {/* Parks */}
        <rect x="40" y="250" width="120" height="90" rx="10" fill="#DCEFE0" />
        <rect x="420" y="60" width="120" height="80" rx="10" fill="#DCEFE0" />
        {/* River — diagonal sky band */}
        <path d="M-20 110 L240 250 L300 420 L210 420 L150 250 L-20 150 Z" fill="#CDEAF7" />
        {/* Street grid */}
        <g stroke="#DBE6EE" strokeWidth="6" strokeLinecap="round">
          {vLines.map((x) => <line key={'v' + x} x1={x} y1="0" x2={x} y2="420" />)}
          {hLines.map((y) => <line key={'h' + y} x1="0" y1={y} x2="600" y2={y} />)}
        </g>
        {/* Major arterials */}
        <g stroke="#C7D4DF" strokeWidth="11" strokeLinecap="round">
          <line x1="0" y1="156" x2="600" y2="156" />
          <line x1="360" y1="0" x2="360" y2="420" />
        </g>

        {/* Highlighted ward polygon */}
        <path d="M250 120 L470 150 L450 320 L300 360 L210 270 Z"
          fill="rgba(65,182,230,0.16)" stroke="var(--sky-500)" strokeWidth="3.5" strokeLinejoin="round"
          strokeDasharray="1 0" style={{ transition: 'opacity 600ms' }} />

        {/* Sweep route — the block being cleaned tomorrow */}
        <line x1="280" y1="210" x2="430" y2="232" stroke="var(--red-500)" strokeWidth="7" strokeLinecap="round"
          strokeDasharray="2 14" style={{ opacity: active ? 1 : 0.4 }}>
          {active && <animate attributeName="stroke-dashoffset" from="0" to="-160" dur="6s" repeatCount="indefinite" />}
        </line>

        {/* Star pin — user's address */}
        <g transform="translate(330,205)">
          <ellipse cx="0" cy="26" rx="16" ry="5" fill="rgba(14,34,56,0.18)" />
          <circle cx="0" cy="0" r="22" fill="#fff" stroke="var(--sky-500)" strokeWidth="3" />
          <path transform="translate(-11,-11) scale(0.22)" d="M50 2 L61 31 L91.6 26 L72 50 L91.6 74 L61 69 L50 98 L39 69 L8.4 74 L28 50 L8.4 26 L39 31 Z" fill="var(--sky-500)" />
        </g>
      </svg>

      {/* Floating ward chip */}
      <div style={{ position: 'absolute', top: 16, left: 16 }}>
        <WardBadge ward={ward} size="md" />
      </div>
      {/* Legend */}
      <div style={{ position: 'absolute', bottom: 16, right: 16, display: 'flex', gap: 14, alignItems: 'center',
        background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(6px)', borderRadius: 999, padding: '8px 14px', boxShadow: 'var(--shadow-sm)' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, font: '600 12px/1 var(--font-sans)', color: 'var(--ink-700)' }}>
          <span style={{ width: 16, height: 4, borderRadius: 2, background: 'var(--red-500)' }} /> Sweep route
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, font: '600 12px/1 var(--font-sans)', color: 'var(--ink-700)' }}>
          <span style={{ width: 12, height: 12, borderRadius: 3, background: 'rgba(65,182,230,0.3)', border: '1.5px solid var(--sky-500)' }} /> Your ward
        </span>
      </div>
    </div>
  );
}

window.WardMap = WardMap;

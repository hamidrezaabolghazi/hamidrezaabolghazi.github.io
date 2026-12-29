/* Decorative motion graphics, drawn in SVG/CSS. Hidden from screen readers. */
const tracks = [[14, 22, 9, 30, 17], [26, 11, 33, 15, 8], [8, 40, 12, 19, 21]];

export function Timeline() {
  return (
    <div className="tl" dir="ltr" aria-hidden="true">
      <div className="tl-ruler" />
      {tracks.map((clips, t) => {
        // Each duplicated set fills half of the 200%-wide track so the loop has no gap or jump.
        const total = clips.reduce((a, b) => a + b, 0);
        return (
          <div className="tl-track" key={t}>
            {[...clips, ...clips].map((w, i) => <i key={i} style={{ width: `${(w / total) * 50}%` }} />)}
          </div>
        );
      })}
      <span className="tl-head" />
    </div>
  );
}

export function Viewfinder() {
  return (
    <div className="vf" aria-hidden="true">
      <i /><i /><i /><i />
      <span className="vf-rec" dir="ltr">REC</span>
    </div>
  );
}

const paths = ['M40 60 C110 60 110 25 180 25 S250 60 320 60', 'M40 60 C110 60 110 95 180 95 S250 60 320 60', 'M320 60 H460'];
const nodes = [[40, 60], [180, 25], [180, 95], [320, 60], [460, 60]];

export function FlowGraphic() {
  return (
    <svg className="flowfx" viewBox="0 0 500 120" aria-hidden="true">
      {paths.map(d => <g key={d}><path d={d} /><path d={d} className="pulse" /></g>)}
      {nodes.map(([x, y]) => <rect key={`${x}-${y}`} x={x - 9} y={y - 9} width="18" height="18" rx="5" />)}
    </svg>
  );
}

export function Wave() {
  return (
    <div className="wave" dir="ltr" aria-hidden="true">
      {Array.from({ length: 48 }, (_, i) => (
        <i key={i} style={{ height: `${20 + Math.abs(Math.sin(i * 0.7) * Math.cos(i * 0.23)) * 80}%`, animationDelay: `${-i * 0.09}s` }} />
      ))}
    </div>
  );
}

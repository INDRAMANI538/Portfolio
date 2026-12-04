/** A ruled ribbon. Each engraved line follows the same fold at a different depth. */
export default function Engraving() {
  return <svg className="engraving" aria-hidden="true" focusable="false" viewBox="0 0 900 580" fill="none">
    <defs><linearGradient id="titanium-edge" x1="0" y1="1" x2="1" y2="0" gradientUnits="objectBoundingBox">
      <stop stopColor="#5f686a"/><stop offset=".32" stopColor="#e7e5d7"/><stop offset=".53" stopColor="#596063"/><stop offset=".82" stopColor="#c3c8c5"/><stop offset="1" stopColor="#555a5b"/>
    </linearGradient></defs>
    <g stroke="url(#titanium-edge)" strokeWidth="1.3">{Array.from({ length: 40 }, (_, line) => {
      const t = line / 39;
      return <path key={line} d={`M ${-140 + 64*t} ${480 + 125*t} C ${270 + 65*t} ${560 - 205*t}, ${340 - 70*t} ${40 + 270*t}, ${530 + 60*t} ${148 + 50*t} S ${780 - 130*t} ${504 + 130*t}, 1010 ${330 - 220*t}`}/>;
    })}</g>
  </svg>;
}

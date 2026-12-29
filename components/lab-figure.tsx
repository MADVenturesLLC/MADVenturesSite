/**
 * Decorative studies in cobalt glass. These are geometric objects, never
 * screenshots or data. Keep them in the static markup, off the WebGL stage.
 */
export function LabFigure({ id }: { id: string }) {
  const glass = `url(#${id}-glass)`;
  const edge = `url(#${id}-edge)`;
  const light = `url(#${id}-light)`;
  const range = (length: number) => Array.from({ length }, (_, i) => i);

  function sculpture() {
    switch (id) {
      case "financial":
        return [-1, 0, 1].map((level) => (
          <g key={level} transform={`translate(0 ${-level * 29})`}>
            <path d="M18 100v8l80 41 84-41v-8" fill="#072368" stroke={edge} />
            <path d="M98 140v9l84-41v-8" fill={edge} opacity=".55" />
            <path d="M18 100 102 59l80 41-84 41Z" fill={glass} stroke={edge} />
            <path d="M26 100 102 63l72 37-76 37Z" stroke="#8abeff" opacity=".5" strokeWidth=".6" />
            <path d="m19 100 79 41 82-40" stroke={edge} strokeWidth="1.6" />
            {level === 1 && (
              <g transform="matrix(.8 .41 -.84 .41 102 59)">
                <path d="M19 23h62M19 32h62M19 41h62M19 50h62M19 59h62M19 68h62M19 77h62" stroke="#a9ceff" opacity=".7" />
                <path d="M38 18v64M68 18v64" stroke="#dceaff" />
              </g>
            )}
          </g>
        ));
      case "jarvis":
        return (
          <g transform="rotate(-24 100 100)">
            <circle cx="100" cy="100" r="61" fill={glass} stroke={edge} />
            {range(24).map((i) => (
              <ellipse key={i} cx="100" cy="100" rx="32" ry="61" transform={`rotate(${i * 7.5} 100 100)`} stroke={edge} strokeWidth=".85" />
            ))}
            <circle cx="100" cy="100" r="42" fill={light} />
            <circle cx="100" cy="100" r="13" stroke="#dceaff" strokeDasharray="1 2" />
            <ellipse cx="100" cy="100" rx="84" ry="21" stroke={edge} />
            <ellipse cx="100" cy="100" rx="90" ry="25" stroke="#87baff" strokeDasharray="1 4" />
            <path d="M100 23v154" stroke="#669fff" opacity=".45" />
            <circle cx="169" cy="112" r="3" fill="#e5efff" />
          </g>
        );
      case "social":
        return [-1, 0, 1].map((i) => (
          <g key={i} transform={`matrix(1 -.42 0 1 ${62 + 29 * i} ${61 + 12 * i})`}>
            <rect width="72" height="108" rx="5" fill={glass} stroke={edge} />
            <rect x="4" y="4" width="64" height="100" rx="3" stroke="#97c6ff" opacity=".5" strokeWidth=".65" />
            {i === 1 && (
              <>
                <circle cx="36" cy="54" r="22" fill={glass} stroke={edge} />
                <path d="M9 54h54M36 27v54" stroke="#a3c6ff" strokeWidth=".6" />
                <circle cx="36" cy="54" r="13" stroke="#eaf3ff" strokeDasharray="1 2" />
              </>
            )}
          </g>
        ));
      case "research":
        return [1, -1].flatMap((z) => [[0, -21], [-37, 0], [37, 0], [0, 21]].map(([x, y]) => (
          <g key={`${z}-${x}-${y}`} transform={`translate(${100 + x} ${100 + z * 25 + y})`}>
            <path d="M-32-18v36l32 18 32-18v-36" fill={glass} stroke={edge} />
            <path d="M0 0v36l32-18v-36Z" fill="#031537" fillOpacity=".64" stroke={edge} />
            <path d="M-32-18 0-36l32 18L0 0Z" fill={y < 0 && z === -1 ? light : glass} stroke={edge} />
            <path d="M-32-18 0 0l32-18M0 0v36" stroke="#d4e5ff" strokeWidth=".85" />
          </g>
        )));
      case "crate":
        return (
          <g transform="translate(100 100) rotate(-25) scale(1 .72)">
            <circle cy="7" r="84" fill="#081b44" stroke={edge} />
            <circle r="84" fill={glass} stroke={edge} />
            {range(17).map((i) => (
              <circle key={i} r={31 + i * 3} stroke={edge} opacity={.44 + (i % 4) * .12} />
            ))}
            <path d="M-75-37 -8-6 -36-75ZM75 37 8 6 36 75Z" fill="#d7ebff" opacity=".24" />
            <circle r="26" fill={glass} stroke={edge} />
            <circle r="6" fill="#08090b" stroke="#eff5ff" />
            <circle r="89" stroke="#72aaff" strokeDasharray="1 4" />
          </g>
        );
      case "gridiron":
        return (
          <g transform="translate(100 100) rotate(-32)">
            <path d="M-89 0Q0-98 89 0 0 98-89 0Z" fill={glass} stroke={edge} />
            {range(9).map((i) => (
              <path key={i} d={`M-89 0Q0 ${(i - 4) * 23} 89 0`} stroke={edge} strokeWidth=".8" />
            ))}
            {range(11).map((i) => (
              <ellipse key={i} cx={(i - 5) * 14} rx={12 - Math.abs(i - 5)}
                ry={49 - 1.2 * (i - 5) ** 2} stroke={edge} strokeWidth=".8" />
            ))}
            <path d="M-32 0H32M-24-6V6M-16-6V6M-8-6V6M0-6V6M8-6V6M16-6V6M24-6V6" stroke="#e7efff" strokeWidth="2.5" />
          </g>
        );
      case "dominion":
        return (
          <>
            <path d="M12 124v10l88 44 88-44v-10L100 80Z" stroke={edge} fill={glass} />
            {range(20).map((i) => (
              <path key={i} stroke={edge} fill={glass} strokeWidth=".85"
                d={range(20).map((j) => {
                  // Two hills sampled on an isometric grid, drawn from back to front.
                  const height = 65 * Math.exp(-((i - 7) ** 2 + (j - 11) ** 2) / 19)
                    + 31 * Math.exp(-((i - 12) ** 2 + (j - 5) ** 2) / 14);
                  const x = 100 + (j - i) * 4.6;
                  const y = 80 + (j + i) * 2.3 - height;
                  return `${j ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
                }).join("")}
              />
            ))}
          </>
        );
      case "media":
        return [2, 1, 0].map((i) => (
          <g key={i} transform={`matrix(1 -.35 0 1 ${21 + i * 13} ${81 - i * 13})`}>
            <rect width="132" height="82" rx="3" fill={glass} stroke={edge} />
            <path d="M6 7h120M6 75h120" stroke="#b0cfff" strokeDasharray="6 5" strokeWidth="4" />
            <path d="M6 13h120M6 69h120" stroke="#779ecc" />
            {i === 0 && <path d="M55 23v36l30-18Z" fill={glass} stroke="#dceaff" strokeWidth="1.5" />}
          </g>
        ));
    }
  }

  return (
    <span className="build__figure" aria-hidden="true">
      <svg viewBox="0 0 200 200" fill="none" strokeLinejoin="round">
        <defs>
          <linearGradient id={`${id}-glass`} x1=".9" y1=".1" x2=".22" y2=".98">
            <stop stopColor="#8dbbff" stopOpacity=".8" />
            <stop offset=".2" stopColor="#146bff" stopOpacity=".8" />
            <stop offset=".58" stopColor="#092b70" stopOpacity=".9" />
            <stop offset=".9" stopColor="#071125" stopOpacity=".9" />
            <stop offset="1" stopColor="#1c5fcd" />
          </linearGradient>
          <linearGradient id={`${id}-edge`} x2=".95" y2=".4">
            <stop stopColor="#327dff" />
            <stop offset=".32" stopColor="#d8eaff" />
            <stop offset=".6" stopColor="#508fff" />
            <stop offset=".91" stopColor="#1262ff" />
            <stop offset="1" stopColor="#a0cdff" />
          </linearGradient>
          <radialGradient id={`${id}-light`}>
            <stop stopColor="white" />
            <stop offset=".16" stopColor="#84baff" />
            <stop offset=".55" stopColor="#146bff" stopOpacity=".9" />
            <stop offset="1" stopColor="#146bff" stopOpacity="0" />
          </radialGradient>
        </defs>
        {sculpture()}
      </svg>
    </span>
  );
}
